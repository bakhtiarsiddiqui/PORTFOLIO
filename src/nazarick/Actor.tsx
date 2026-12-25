import { useEffect, useMemo, useRef } from 'react';
import { createPortal, useFrame } from '@react-three/fiber';
import { useAnimations, useGLTF } from '@react-three/drei';
import { Euler, Group, LoopOnce, MathUtils, Quaternion, SkinnedMesh, Vector2 } from 'three';
import { clone } from 'three/addons/utils/SkeletonUtils.js';
import { BannerSeal } from './BannerSeal';
import { gazeAngles } from './gaze';
import { impactTime, useCourt } from './store';

type Props = {
  kind: 'sovereign' | 'guardian';
  position: [number, number, number];
  pointer: { x: number; y: number };
  scale?: number;
  onImpact: () => void;
  onBannerSelect: () => void;
  onBannerHover: (active: boolean) => void;
};

const gaze = new Euler(0, 0, 0, 'YXZ');
const target = new Quaternion();

export function Actor({ kind, position, pointer, scale = 1, onImpact, onBannerSelect, onBannerHover }: Props) {
  const path = kind === 'sovereign' ? 'sovereign' : 'frost_warden';
  const { scene, animations } = useGLTF(`/models/${path}_proxy.glb`);
  const instance = useMemo(() => {
    const copy = clone(scene);
    copy.traverse(node => {
      if (node instanceof SkinnedMesh) {
        node.frustumCulled = false;
        node.castShadow = true;
        // Both proxies ship the same grip-weighted props; only the Warden carries them.
        const joints = node.geometry.getAttribute('skinIndex');
        if (kind === 'sovereign' && joints?.getX(0) === 5) node.visible = false;
      }
    });
    return copy;
  }, [scene, kind]);
  const root = useRef<Group>(null!);
  const { actions } = useAnimations(animations, root);
  const head = instance.getObjectByName('Head');
  const grip = instance.getObjectByName('BannerGrip');
  const neck = instance.getObjectByName('Neck');
  const headBind = useMemo(() => head?.quaternion.clone(), [head]);
  const tracking = useRef(new Vector2());
  const awareness = useRef(0);
  const active = useRef('');
  const guardian = useCourt(state => state.guardian);
  const reduced = useCourt(state => state.reduced);
  if (!neck || !head || !animations.some(clip => clip.name === 'idle') ||
      (kind === 'guardian' && !['banner_raise', 'banner_hold', 'banner_slam', 'banner_reset']
        .every(name => animations.some(clip => clip.name === name)))) {
    throw new Error('The character asset does not match the Phase 1 rig contract.');
  }

  useEffect(() => {
    if (actions.idle) {
      actions.idle.reset().play();
      actions.idle.paused = reduced;
    }
  }, [actions, reduced]);

  useEffect(() => {
    if (kind !== 'guardian') return;
    if (guardian === 'aware') awareness.current = 0;
    const next = guardian === 'present' ? 'banner_raise'
      : guardian === 'selected' ? 'banner_slam'
      : guardian === 'reset' ? 'banner_reset'
      : guardian === 'transition' ? active.current : '';
    if (next === active.current) return;
    actions[active.current]?.fadeOut(.12);
    active.current = next;
    const action = actions[next];
    if (!action) return;
    action.reset().setLoop(LoopOnce, 1).fadeIn(.12).play();
    action.clampWhenFinished = true;
    if (reduced && next !== 'banner_slam') action.time = action.getClip().duration;
  }, [actions, kind, guardian, reduced]);

  useFrame((_, delta) => {
    const court = useCourt.getState();
    if (kind === 'sovereign' && head && headBind && neck) {
      const enabled = !court.reduced && !court.locked;
      tracking.current.x = MathUtils.damp(tracking.current.x, enabled ? pointer.x : 0, 6, delta);
      tracking.current.y = MathUtils.damp(tracking.current.y, enabled ? pointer.y : 0, 6, delta);
      // The authored idle owns Neck. Head is unkeyed and receives its own local offset.
      const angles = gazeAngles(tracking.current.x, tracking.current.y);
      gaze.set(angles.headPitch, angles.headYaw, 0);
      head.quaternion.copy(headBind).multiply(target.setFromEuler(gaze));
      // The mixer refreshes the neck pose before this frame callback.
      if (actions.idle?.isScheduled()) {
        gaze.set(angles.neckPitch, angles.neckYaw, 0);
        neck.quaternion.multiply(target.setFromEuler(gaze));
      }
      return;
    }
    if (kind !== 'guardian') return;
    if (court.guardian === 'aware') {
      awareness.current += delta;
      if (awareness.current >= (court.reduced ? 0 : .10)) court.advance('aware', 'present');
    }
    const action = actions[active.current];
    if (court.guardian === 'selected' && active.current === 'banner_slam' && action && action.time >= impactTime) {
      onImpact();
    }
    if (court.guardian === 'reset' && active.current === 'banner_reset' && action?.paused) court.advance('reset', 'idle');
    if (court.guardian === 'present' && active.current === 'banner_raise' && action?.paused && actions.banner_hold) {
      action.fadeOut(.12);
      actions.banner_hold.reset().fadeIn(.12).play();
      active.current = 'banner_hold';
    }
  });

  return <group ref={root} position={position} scale={scale}
    onPointerOver={kind === 'guardian' ? () => onBannerHover(true) : undefined}
    onPointerOut={kind === 'guardian' ? event => {
      if (!event.intersections.some(hit => instance.getObjectById(hit.object.id))) onBannerHover(false);
    } : undefined}
    onClick={kind === 'guardian' ? onBannerSelect : undefined}>
    <primitive object={instance} />
    {kind === 'guardian' && grip && createPortal(<BannerSeal />, grip)}
  </group>;
}
