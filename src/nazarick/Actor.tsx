import { finish } from './finish';
import { useEffect, useMemo, useRef } from 'react';
import { createPortal, useFrame } from '@react-three/fiber';
import { useAnimations, useGLTF } from '@react-three/drei';
import {
  Euler,
  Group,
  LoopOnce,
  MathUtils,
  Quaternion,
  SkinnedMesh,
  Vector2,
} from 'three';
import { clone } from 'three/addons/utils/SkeletonUtils.js';
import { BannerSeal } from './BannerSeal';
import { gazeAngles } from './gaze';
import { impactTime, useCourt } from './store';

type Props = {
  kind: 'sovereign' | 'guardian';
  model?: string;
  label?: string;
  position: [number, number, number];
  pointer: { x: number; y: number };
  scale?: number;
  onImpact: () => void;
  onBannerSelect: (label?: string) => void;
  onBannerHover: (active: boolean) => void;
};

// Skeleton clones share GLTF materials. Keep the shader clock with its source
// so returning from a chamber updates the already compiled uniform.
const clocks = new WeakMap<Group, { value: number }>();
function clockFor(model: Group) {
  const cached = clocks.get(model);
  if (cached) return cached;
  const clock = { value: 0 };
  clocks.set(model, clock);
  return clock;
}
const gaze = new Euler(0, 0, 0, 'YXZ');
const target = new Quaternion();

export function Actor({
  model,
  label,
  kind,
  position,
  pointer,
  scale = 1,
  onImpact,
  onBannerSelect,
  onBannerHover,
}: Props) {
  const path = model ?? (kind === 'sovereign' ? 'sovereign' : 'warden');
  const { scene, animations } = useGLTF(`/models/${path}.glb`);
  const hairTime = clockFor(scene);
  const instance = useMemo(() => {
    const copy = clone(scene);
    copy.traverse((node) => {
      if (node instanceof SkinnedMesh) {
        node.frustumCulled = false;
        node.castShadow = true;
      }
    });
    finish(copy, kind === 'sovereign' ? hairTime : undefined);
    return copy;
  }, [scene, kind, hairTime]);
  const root = useRef<Group>(null!);
  const { actions } = useAnimations(animations, root);
  const head = instance.getObjectByName('Head');
  const grip = instance.getObjectByName('BannerGrip');
  const neck = instance.getObjectByName('Neck');
  const headBind = useMemo(() => head?.quaternion.clone(), [head]);
  const tracking = useRef(new Vector2());
  const awareness = useRef(0);
  const active = useRef('');
  const guardian = useCourt((state) =>
    !label || state.section === label ? state.guardian : 'idle',
  );
  const eyes = useMemo(
    () => ['Eye1', 'Eye-1'].map((id) => instance.getObjectByName(id)),
    [instance],
  );
  const reduced = useCourt((state) => state.reduced);
  if (
    !neck ||
    !head ||
    (kind === 'guardian' && !grip) ||
    !animations.some((clip) => clip.name === 'idle') ||
    (kind === 'guardian' &&
      !['banner_raise', 'banner_hold', 'banner_slam', 'banner_reset'].every(
        (name) => animations.some((clip) => clip.name === name),
      ))
  ) {
    throw new Error(
      'The character asset does not match the Phase 1 rig contract.',
    );
  }

  useEffect(() => {
    if (actions.idle) {
      actions.idle.reset().play();
      actions.idle.paused = reduced;
      if (actions.blink) {
        actions.blink.reset().play();
        actions.blink.paused = reduced;
      }
    }
  }, [actions, reduced]);

  useEffect(() => {
    if (kind !== 'guardian') {
      if (!reduced && guardian === 'selected')
        actions.command?.reset().setLoop(LoopOnce, 1).play();
      return;
    }
    if (guardian === 'aware') awareness.current = 0;
    if (reduced) {
      actions.attention?.stop();
      actions[active.current]?.stop();
      active.current = '';
      if (guardian === 'reset') useCourt.getState().advance('reset', 'idle');
      if (guardian !== 'selected') return;
    }
    if (guardian === 'present' && !reduced)
      actions.attention?.reset().setLoop(LoopOnce, 1).play();
    const next =
      guardian === 'present'
        ? 'banner_raise'
        : guardian === 'selected'
          ? 'banner_slam'
          : guardian === 'reset'
            ? 'banner_reset'
            : guardian === 'transition'
              ? active.current
              : '';
    if (next === active.current) return;
    actions[active.current]?.fadeOut(0.12);
    active.current = next;
    const action = actions[next];
    if (!action) return;
    action.reset().setLoop(LoopOnce, 1).fadeIn(0.12).play();
    action.clampWhenFinished = true;
  }, [actions, kind, guardian, reduced]);

  useFrame((_, delta) => {
    const court = useCourt.getState();
    if (kind === 'sovereign' && head && headBind && neck) {
      if (!court.reduced) hairTime.value += Math.min(delta, 0.05);
      const enabled = !court.reduced && !court.locked;
      tracking.current.x = MathUtils.damp(
        tracking.current.x,
        enabled ? pointer.x : 0,
        6,
        delta,
      );
      tracking.current.y = MathUtils.damp(
        tracking.current.y,
        enabled ? pointer.y : 0,
        6,
        delta,
      );
      // Idle drives the spine. Gaze uses local axes on the neck and head.
      const angles = gazeAngles(tracking.current.x, tracking.current.y);
      gaze.set(angles.headPitch, angles.headYaw, 0);
      head.quaternion.copy(headBind).multiply(target.setFromEuler(gaze));

      if (actions.idle?.isScheduled()) {
        gaze.set(angles.neckPitch, angles.neckYaw, 0);
        neck.quaternion.copy(target.setFromEuler(gaze));
        for (const eye of eyes)
          if (eye)
            eye.rotation.set(
              -tracking.current.y * 0.11,
              tracking.current.x * 0.19,
              0,
            );
      }
      return;
    }
    if (kind !== 'guardian' || (label && label !== court.section)) return;
    if (court.guardian === 'aware') {
      awareness.current += delta;
      if (awareness.current >= (court.reduced ? 0 : 0.1))
        court.advance('aware', 'present');
    }
    const action = actions[active.current];
    if (
      court.guardian === 'selected' &&
      active.current === 'banner_slam' &&
      action &&
      action.time >= impactTime
    ) {
      onImpact();
    }
    if (
      court.guardian === 'reset' &&
      active.current === 'banner_reset' &&
      action?.paused
    )
      court.advance('reset', 'idle');
    if (
      court.guardian === 'present' &&
      active.current === 'banner_raise' &&
      action?.paused &&
      actions.banner_hold
    ) {
      action.fadeOut(0.12);
      actions.banner_hold.reset().fadeIn(0.12).play();
      active.current = 'banner_hold';
    }
  });

  return (
    <group
      ref={root}
      name={path}
      onDoubleClick={
        kind === 'sovereign'
          ? () => {
              if (!reduced)
                actions.greeting?.reset().setLoop(LoopOnce, 1).play();
            }
          : undefined
      }
      position={position}
      scale={scale}
      onPointerOver={
        kind === 'guardian'
          ? () => {
              useCourt.getState().choose(label ?? 'Projects');
              onBannerHover(true);
            }
          : undefined
      }
      onPointerOut={
        kind === 'guardian'
          ? (event) => {
              if (
                !event.intersections.some((hit) =>
                  instance.getObjectById(hit.object.id),
                )
              )
                onBannerHover(false);
            }
          : undefined
      }
      onClick={kind === 'guardian' ? () => onBannerSelect(label) : undefined}
    >
      <primitive object={instance} />
      {kind === 'guardian' &&
        grip &&
        createPortal(
          <BannerSeal label={label ?? 'Projects'} offset={0.244} />,
          grip,
        )}
    </group>
  );
}
