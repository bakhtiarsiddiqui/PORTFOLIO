"""Generate editable court assets. Run from repository root with Blender Python."""
import bpy as b, math as m, os, sys, json
from mathutils import Vector
from math import pi, sin, cos
from pathlib import Path

root = Path.cwd()


def start():
    b.ops.wm.read_factory_settings(use_empty=True)
    global parts, mats, joint
    parts = []
    mats = {}
    joint = None
    for name, hexcode, metal, rough, light in [
        ("basalt", "26243b", 0.31, 0.38, 0),
        ("limestone", "58526a", 0.13, 0.65, 0),
        ("inlay", "de9c41", 0.82, 0.27, 0),
        ("bronze", "976036", 0.72, 0.36, 0),
        ("steel", "b1c4dc", 0.8, 0.25, 0),
        ("velvet", "45123e", 0, 0.81, 0),
        ("glass", "7297ff", 0.12, 0.27, 2),
        ("pearl", "ffda82", 0.4, 0.22, 1.6),
        ("violet", "ae5bff", 0.32, 0.27, 2),
        ("onyx", "19172b", 0.66, 0.27, 0),
        ("skin", "f4bda3", 0, 0.59, 0),
        ("silk", "e9dfd7", 0.05, 0.48, 0),
        ("wine", "961337", 0.12, 0.52, 0),
        ("ice", "59deff", 0.35, 0.19, 2),
        ("cobalt", "265482", 0.76, 0.31, 0),
        ("amber", "da6124", 0.23, 0.42, 0),
        ("ink", "120e20", 0, 0.55, 0),
        ("navy", "18344e", 0.42, 0.32, 0),
    ]:
        mat = b.data.materials.new(name)
        mat.use_nodes = True
        node = mat.node_tree.nodes.get("Principled BSDF")
        color = [(int(hexcode[i : i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4)] + [1]
        for key, value in [
            ("Base Color", color),
            ("Roughness", rough),
            ("Metallic", metal),
            ("Emission Color", color),
            ("Emission Strength", light),
        ]:
            node.inputs[key].default_value = value
        mats[name] = mat


def add(mat, loc, size, rot=(0, 0, 0), smooth=False):
    obj = b.context.object
    obj.location = loc
    obj.scale = size
    obj.rotation_euler = rot
    obj.data.materials.append(mats[mat])
    if smooth:
        for f in obj.data.polygons:
            f.use_smooth = True
    if joint:
        obj.vertex_groups.new(name=joint).add(
            list(range(len(obj.data.vertices))), 1, "REPLACE"
        )
    parts.append(obj)


def box(mat, x, y, z, w, d, h, angle=0):
    b.ops.mesh.primitive_cube_add(size=1)
    add(mat, (x, y, z), (w, d, h), (0, angle, 0))


def oval(mat, x, y, z, w, d, h, angle=0):
    b.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10)
    add(mat, (x, y, z), (w, d, h), (0, angle, 0), True)


def spire(mat, x, y, z, r, h, top=0, n=8, angle=0):
    b.ops.mesh.primitive_cone_add(vertices=n, radius1=r, radius2=top, depth=h)
    add(mat, (x, y, z + h / 2), (1, 1, 1), (0, angle, 0))


def rod(mat, a, end, r, top=None, n=8):
    v = Vector(end) - Vector(a)
    b.ops.mesh.primitive_cone_add(
        vertices=n, radius1=r, radius2=r if top is None else top, depth=v.length
    )
    add(mat, Vector(a) + v * 0.5, (1, 1, 1), v.to_track_quat("Z", "Y").to_euler())


def ring(mat, x, y, z, r, t):
    b.ops.mesh.primitive_torus_add(
        major_radius=r, minor_radius=t, major_segments=48, minor_segments=6
    )
    add(mat, (x, y, z), (1, 1, 1), (pi / 2, 0, 0), True)


def gem(mat, x, y, z, w, h):
    box(mat, x, y, z, w, 0.055, w, pi / 4)
    oval(mat, x, y - 0.035, z, w * 0.42, 0.05, h)


def join(name):
    b.ops.object.select_all(action="DESELECT")
    for obj in parts:
        obj.select_set(True)
    b.context.view_layer.objects.active = parts[0]
    b.ops.object.join()
    obj = b.context.object
    obj.name = name
    b.ops.object.transform_apply(location=True, rotation=True, scale=True)
    parts.clear()
    return obj


def save(name, kind):
    b.context.preferences.filepaths.save_version = 0
    b.ops.wm.save_as_mainfile(
        filepath=str(root / f"assets-source/blender/{kind}/{name}.blend"), compress=True
    )
    b.ops.export_scene.gltf(
        filepath=str(root / f"public/models/{name}.glb"),
        export_animation_mode="NLA_TRACKS",
        export_yup=True,
        export_force_sampling=False,
        export_extras=True,
    )


def arch(x, y, z, w, h, mat="bronze", r=0.05):
    for side in [-1, 1]:
        last = (x + side * w, y, z)
        for i in range(1, 10):
            t = i / 9
            pt = (x + side * w * (1 - t * t), y, z + h * t)
            rod(mat, last, pt, r)
            last = pt


def hall():
    start()
    box("basalt", 0, 5, 6, 28, 0.4, 15)
    for x in [-8, -5.5, -3, 0, 3, 5.5, 8]:
        box("navy", x, 4.75, 4, 2.4, 0.12, 8)
        for j in [-1, 0, 1]:
            a = x + j * 0.62
            box("glass", a, 4.6, 4.8, 0.54, 0.08, 5.8 - abs(j) * 1.3)
            for k in range(4):
                box("bronze", a, 4.52, 3 + k * 1.05, 0.6, 0.08, 0.045)
            arch(a, 4.49, 7.66 - abs(j) * 0.65, 0.31, 0.82)
        arch(x, 4.4, 7, 1.19, 2.6, "limestone", 0.13)
        for side in [-1, 1]:
            a = x + side * 1.1
            spire("limestone", a, 4.4, 0, 0.2, 7, 0.15)
            for z in [0.3, 1.9, 6.9]:
                spire("inlay", a, 4.4, z, 0.25, 0.12, 0.24)
        for j in [-1, 0, 1]:
            a = x + j * 0.62
            for k in range(7):
                for sign in [-1, 1]:
                    rod(
                        "navy",
                        (a - 0.29, 4.48, 2.5 + k * 0.66),
                        (a + 0.29, 4.48, 2.5 + k * 0.66 + sign * 0.65),
                        0.018,
                        None,
                        4,
                    )
        for z in [3.55, 5.81]:
            ring("bronze", x, 4.37, z, 0.86, 0.05)
            for j in range(8):
                a = j * pi / 4
                ring("bronze", x + cos(a) * 0.58, 4.38, z + sin(a) * 0.58, 0.23, 0.024)
            ring("inlay", x, 4.36, z, 0.35, 0.018)
        join("Stained glass bay")

    for side in [-1, 1]:
        for x in [1.46, 4.19, 5.87]:
            a = x * side
            box("basalt", a, 3.37, 4.3, 0.36, 0.84, 8.6)
            for offset in [-0.16, 0, 0.16]:
                spire("limestone", a + offset, 2.91, 0, 0.086, 8, 0.062, 10)
            for z in [0.21, 0.54, 2.5, 5.16, 7.6]:
                spire("bronze", a, 3.03, z, 0.371, 0.161, 0.302, 8)
                spire("inlay", a, 3.03, z + 0.163, 0.299, 0.029, 0.299, 8)
        for j in range(3):
            arch(
                side * 2.82,
                2.76 + j * 0.11,
                4.45,
                1.36 - j * 0.079,
                2.18 - j * 0.05,
                "bronze" if j == 1 else "basalt",
                0.092,
            )
        join("Buttresses")
    for side in [-1, 1]:
        for y in [3.5, 0.2, -3.1, -6.4]:
            x = side * 6.65
            spire("basalt", x, y, 0, 0.72, 8, 0.52, 16)
            for i in range(12):
                t = i * pi / 6
                spire(
                    "limestone", x + 0.57 * cos(t), y + 0.57 * sin(t), 0, 0.1, 7.6, 0.07
                )
            for z, r, h in [
                (0, 0.95, 0.45),
                (0.45, 0.83, 0.21),
                (0.7, 0.76, 0.08),
                (3, 0.69, 0.07),
                (7.1, 0.78, 0.25),
                (7.38, 0.86, 0.24),
            ]:
                spire("bronze" if h > 0.1 else "inlay", x, y, z, r, h, r, 12)
            box("basalt", side * 8, y, 5, 0.5, 3.4, 13)
            for z in [1, 4, 4.25, 7]:
                box("bronze", side * 7.5, y, z, 1.2, 3.4, 0.14)
            for i in range(8):
                spire("limestone", side * 7, y + i * 0.4, 4.3, 0.08, 0.9, 0.055)
            box("inlay", side * 7, y + 1.4, 5.2, 0.15, 3.4, 0.08)
        for x in [2.05, 4.75]:
            x *= side
            box("velvet", x, 3.88, 4, 1.08, 0.11, 6)
            for j in range(9):
                rod(
                    "velvet",
                    (x - 0.46 + j * 0.115, 3.83, 1),
                    (x - 0.46 + j * 0.115, 3.83, 7),
                    0.067,
                    0.06,
                )
            for j in range(12):
                rod(
                    "bronze",
                    (x - 0.49 + j * 0.089, 3.8, 1),
                    (x - 0.49 + j * 0.089, 3.8, 0.78 + 0.06 * cos(j)),
                    0.012,
                )

            for d in [-0.48, 0.48]:
                box("inlay", x + d, 3.8, 4, 0.032, 0.05, 6)
            for z in [2, 4, 6]:
                ring("inlay", x, 3.78, z, 0.39, 0.018)
                gem("inlay", x, 3.74, z, 0.27, 0.45)
        join("Arcade")
    for y in [3.5, 0.2, -3.1, -6.4]:
        arch(0, y, 7.5, 6.6, 4.3, "limestone", 0.32)
        arch(0, y - 0.23, 7.42, 6.6, 4.3, "inlay", 0.055)
    box("basalt", 0, 0, 12, 19, 22, 0.3)
    for i in range(7):
        z = i * 0.15
        box("basalt", 0, 0.4, z + 0.075, 6.9 - i * 0.46, 7 - i * 0.66, 0.15)
        box("inlay", 0, -3.105 + i * 0.33, z + 0.132, 6.91 - i * 0.46, 0.024, 0.024)
        box("velvet", 0, -3.11 + i * 0.33, z + 0.08, 1.95, 0.36, 0.156)
    for side in [-1, 1]:
        for j in range(7):
            x = side * (3.3 - j * 0.225)
            z = 0.15 * (j + 1)
            y = -3 + j * 0.33
            spire("bronze", x, y, z, 0.11, 0.074, 0.08)
            spire("pearl", x, y, z + 0.074, 0.033, 0.17, 0.032)
            spire("pearl", x, y, z + 0.24, 0.043, 0.125, 0)
    join("Vault and dais")
    box("onyx", 0, 0.56, 2.6, 1.62, 0.48, 3.15)
    box("velvet", 0, 0.26, 2.64, 1.29, 0.24, 2.55)
    box("onyx", 0, 0, 1.37, 1.79, 1.32, 0.64)
    box("velvet", 0, -0.11, 1.74, 1.44, 1.14, 0.16)
    for s in [-1, 1]:
        box("onyx", s * 0.73, -0.16, 1.66, 0.27, 1.38, 1.22)
        for z in [1.19, 1.41, 2.22]:
            box("inlay", s * 0.73, -0.16, z, 0.3, 1.41, 0.055)
        gem("inlay", s * 0.73, -0.89, 1.86, 0.16, 0.3)
        for j in range(5):
            x = s * (0.77 + j * 0.117)
            h = 4.82 - j * 0.39
            spire("onyx", x, 0.39, 1.05, 0.117, h - 1.05, 0.092)
            spire("inlay", x, 0.39, h, 0.109, 0.55)
            rod("inlay", (x, 0.26, 1.1), (x, 0.26, h), 0.024)
        for j in range(4):
            rod(
                "bronze",
                (s * 0.66, 0.1, 3.1 + j * 0.16),
                (0, 0.1, 3.6 + j * 0.16),
                0.009,
            )
    for r in [0.97, 1.09, 1.42]:
        ring("inlay", 0, 0.88, 3.74, r, 0.027)
    for j in range(48):
        t = j * pi / 24
        rod(
            "inlay",
            (cos(t) * 1.1, 0.86, 3.74 + sin(t) * 1.1),
            (
                cos(t) * (1.89 if j % 3 == 0 else 1.49),
                0.86,
                3.74 + sin(t) * (1.89 if j % 3 == 0 else 1.49),
            ),
            0.045,
            0,
        )
    gem("violet", 0, 0.01, 4.13, 0.17, 0.28)
    for s in [-1, 1]:
        for j in range(7):
            x = s * (0.85 + 0.09 * j)
            rod(
                "bronze",
                (s * 0.714, 0.17, 2.61 + 0.12 * j),
                (x, 0.22, 3.84 + 0.15 * j),
                0.086,
                0.004,
                5,
            )
        ring("inlay", s * 0.729, -0.909, 1.85, 0.115, 0.011)
        for z in [1.23, 2.13]:
            for i in range(5):
                oval(
                    "inlay", s * 0.73 + 0.047 * (i - 2), -0.864, z, 0.014, 0.018, 0.014
                )
    join("Sunburst cathedra")
    save("audience", "environments")


if __name__ == "__main__":
    hall()
