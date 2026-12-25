import { MathUtils } from 'three';

export function gazeAngles(x: number, y: number) {
  return {
    headYaw: MathUtils.degToRad(14) * MathUtils.clamp(x, -1, 1),
    headPitch: MathUtils.degToRad(-8) * MathUtils.clamp(y, -1, 1),
    neckYaw: MathUtils.degToRad(4) * MathUtils.clamp(x, -1, 1),
    neckPitch: MathUtils.degToRad(-2) * MathUtils.clamp(y, -1, 1),
  };
}
