"""Court costume plates and weighted character assemblies. Z up, faces -Y."""
import forge as f
import regalia
from forge import b, box, oval, rod, spire, ring, gem, pi, sin, cos, Vector
import sys

names = ["sovereign", "consul", "warden", "strategist", "duchess", "herald"]


def character(index):
    f.start()
    king, consul, ice, sage, lady, herald = [index == i for i in range(6)]
    name = names[index]
    coat = ["onyx", "silk", "cobalt", "wine", "wine", "navy"][index]
    trim = "steel" if ice or consul else "inlay"
    jewel = ["violet", "pearl", "ice", "amber", "wine", "pearl"][index]
    hair = ["silk", "ink", "steel", "ink", "wine", "bronze"][index]
    bones = {}

    def bind(label, p, parent="Root"):
        bones[label] = (p, parent)
        f.joint = label

    bind("Root", (0, 0, 0), None)
    hip = 0.9 if king else 1.17
    chest = hip + 0.58
    face = hip + 1.02
    width = 0.46 if ice else 0.296 if king or herald else 0.235
    bind("Spine", (0, 0, hip))
    oval(coat, 0, 0, hip + 0.37, width, 0.195, 0.476)
    spire(coat, 0, 0, hip - 0.07, width * 0.82, 0.67, width, 16)
    for j in range(4):
        spire(
            trim if j == 2 else "onyx",
            0,
            0,
            hip + 0.055 * j,
            width * 0.91,
            0.045,
            width * 0.91,
            16,
        )
    for s in [-1, 1]:
        for j in range(3):
            rod(
                trim,
                (0, -width - 0.015, chest - 0.25 + j * 0.09),
                (s * width * 0.94, -0.142, chest - 0.07 + j * 0.09),
                0.014,
            )
        oval("onyx", s * 0.105, -0.132, chest + 0.13, 0.096, 0.055, 0.21, s * 0.43)
        rod(trim, (s * 0.18, -0.16, chest + 0.26), (0, -width, chest - 0.02), 0.017)
    rod(
        trim,
        (0, -0.151, chest - 0.035),
        (0, -width - 0.045, chest - 0.035),
        0.099,
        0.074,
        12,
    )
    gem(jewel, 0, -width - 0.03, chest - 0.035, 0.105, 0.112)
    if ice or king or herald:
        regalia.cuirass(width, hip, coat, trim, ice)
        rod(
            trim,
            (0, -width, chest - 0.033),
            (0, -width - 0.143, chest - 0.033),
            0.111,
            0.073,
            12,
        )
        gem(jewel, 0, -width - 0.114, chest - 0.033, 0.067, 0.129)
    if ice or king or herald:
        for s in [-1, 1]:
            for j in range(4):
                h = hip + 0.045 + j * 0.073
                regalia.lock(
                    trim,
                    (s * 0.041, -width - 0.022, h),
                    (s * width, -0.36, h + 0.111),
                    (s * (width + 0.148), -0.038, h + 0.014),
                    0.024,
                )
                regalia.sweep(
                    coat,
                    [
                        (s * 0.117, -0.171, h),
                        (s * (width + 0.071), -0.182, h - 0.08),
                        (s * (width + 0.152), -0.087, h - 0.39),
                    ],
                    [0.051, 0.123, 0],
                    0.45,
                    5,
                )
    bind("Cloak", (0, 0.11, chest), "Spine")
    if not (lady or consul):
        regalia.drape(width, "velvet" if king else coat, trim, 0.53 if king else 0.34)
    if lady or consul:
        regalia.gown(coat, trim, lady)
    if sage:
        for s in [-1, 1]:
            rod(
                "amber",
                (s * 0.19, -0.16, chest + 0.13),
                (s * 0.28, -0.19, 0.63),
                0.048,
                0.096,
            )
            for j in range(4):
                oval(
                    "inlay", s * 0.084, -0.245, hip + 0.19 + j * 0.08, 0.02, 0.02, 0.02
                )
    bind("Neck", (0, 0, chest + 0.12), "Spine")
    spire("skin" if not ice else "onyx", 0, 0, chest + 0.1, 0.099, 0.29, 0.103)
    bind("Head", (0, 0, face - 0.16), "Neck")
    helmet = ice or herald
    if ice:
        regalia.mask(face)
    elif not helmet:
        regalia.portrait(face, hair, king, sage, lady)
    else:
        oval(coat, 0, -0.04, face, 0.21, 0.197, 0.264)
        for s in [-1, 1]:
            rod(
                trim,
                (s * 0.2, -0.09, face + 0.02),
                (0, -0.243, face - 0.19),
                0.079,
                0.036,
            )
            rod(
                coat,
                (s * 0.24, -0.12, face + 0.16),
                (0, -0.26, face + 0.026),
                0.114,
                0.05,
            )
            rod(
                trim,
                (s * 0.15, 0, face + 0.09),
                (s * (0.42 if ice else 0.21), 0.08, face + 0.49),
                0.087,
                0,
            )
        rod(trim, (0, -0.235, face - 0.18), (0, -0.225, face + 0.31), 0.025, 0.053)
        oval("wine", 0, 0.13, face + 0.32, 0.075, 0.36, 0.19)
    for s in [-1, 1]:
        bind("Eye" + str(s), (s * 0.085, -0.215, face - 0.013), "Head")
        if ice:
            regalia.lock(
                "ice",
                (s * 0.038, -0.334, face - 0.052),
                (s * 0.155, -0.315, face + 0.03),
                (s * 0.253, -0.234, face + 0.048),
                0.023,
            )
        elif herald:
            oval(
                "pearl", s * 0.085, -0.233, face - 0.015, 0.066, 0.012, 0.026, -s * 0.18
            )
        else:
            regalia.eye(s, face, jewel)
        side = str(s)
        knee = (s * 0.234, -0.65, hip - 0.058) if king else (s * 0.17, 0, 0.604)
        foot = (knee[0], knee[1] - 0.09, 0.135)
        bind("Thigh" + side, (s * 0.14, 0, hip))
        rod("onyx", (s * 0.14, 0, hip), knee, 0.155, 0.124)
        bind("Shin" + side, knee, "Thigh" + side)
        rod(coat, knee, foot, 0.134, 0.084)
        if not (consul or lady):
            x, y, z = knee
            regalia.sweep(
                coat,
                [
                    (x, y - 0.12, z + 0.21),
                    (x, y - 0.15, z + 0.04),
                    (x, y - 0.153, z - 0.095),
                    (x, y - 0.16, z - 0.32),
                ],
                [0, 0.154, 0.118, 0],
                0.63,
                5,
            )
            for sign in [-1, 1]:
                regalia.lock(
                    trim,
                    (x, y - 0.217, z - 0.21),
                    (x + sign * 0.081, y - 0.22, z + 0.02),
                    (x + sign * 0.14, y - 0.15, z + 0.14),
                    0.019,
                )
            rod(trim, (x, y - 0.13, z), (x, y - 0.248, z), 0.071, 0.061, 12)
            gem(jewel, x, y - 0.233, z, 0.051, 0.075)
        else:
            oval(coat, *knee, 0.115, 0.123, 0.143)
        regalia.sabaton(foot, coat if not (lady or consul) else "ink", trim)
        for j in range(3):
            spire(
                trim,
                foot[0],
                foot[1],
                0.163 + j * 0.098,
                0.104 + j * 0.005,
                0.022,
                0.105 + j * 0.005,
            )
        if consul:
            bind("Wing" + side, (s * 0.18, 0.2, chest), "Spine")
            regalia.plumage(s, chest)
        shoulder = (s * width, 0, chest)
        elbow = (
            s * (0.71 if king else width + 0.12),
            -0.14,
            chest - (0.205 if king else 0.36),
        )
        hand = (
            elbow[0],
            -0.68 if king else -0.46,
            elbow[2] + (-0.004 if king else 0.107),
        )
        bind("Shoulder" + side, shoulder, "Spine")
        rod(coat, shoulder, elbow, 0.131, 0.107)
        if king or ice or herald:
            regalia.mantle(s, width, chest, ice, coat, trim)
        else:
            for j in range(3):
                radius = (0.245 if ice else 0.156) - j * 0.017
                oval(
                    trim if j == 1 else coat,
                    s * (width + 0.081),
                    -0.023,
                    chest + 0.013 + j * 0.055,
                    radius * 1.32,
                    radius,
                    radius * 0.62,
                )
        bind("Forearm" + side, elbow, "Shoulder" + side)
        rod("onyx", elbow, hand, 0.113, 0.071)
        rod(
            trim,
            Vector(elbow).lerp(Vector(hand), 0.69),
            Vector(elbow).lerp(Vector(hand), 0.76),
            0.102,
        )
        for j in range(3):
            pt = Vector(elbow).lerp(Vector(hand), 0.24 + j * 0.18)
            rod(
                coat,
                pt,
                pt + Vector((0, -0.102, 0.009)),
                0.135 - j * 0.01,
                0.111 - j * 0.009,
            )
            rod(
                trim,
                pt,
                pt + Vector((0, -0.015, 0.001)),
                0.14 - j * 0.01,
                0.139 - j * 0.01,
            )
        bind("Hand" + side, hand, "Forearm" + side)
        oval(coat, *hand, 0.084, 0.091, 0.061)
        bind("Digits" + side, hand, "Hand" + side)
        regalia.gauntlet(hand, s, coat, trim, ice, s < 0 and not king)
        if s < 0 and not king:
            bind("BannerGrip", hand, "Hand-1")
            a, y, h = hand
            rod(trim, (a, y, 0.02), (a, y, 2.86), 0.031)
            rod(trim, (a - 0.85, y, 2.52), (a + 0.09, y, 2.52), 0.027)
            gem(jewel, a, y, 2.79, 0.085, 0.125)
            box(coat, a - 0.42, y, 1.991, 0.76, 0.023, 1.044)
            for j in range(21):
                x = a - 0.775 + j * 0.0355
                bottom = 1.43 - 0.19 * (1 - abs(j - 10) / 10)
                rod(coat, (x, y, 1.505), (x, y, bottom), 0.026, 0.019, 6)
                rod(
                    trim,
                    (x, y - 0.016, bottom),
                    (x, y - 0.016, bottom - 0.058),
                    0.013,
                    0.006,
                    5,
                )
            for dx in [-0.77, -0.07]:
                box(trim, a + dx, y - 0.02, 1.99, 0.016, 0.026, 1.04)
    mesh = f.join(name)
    b.ops.object.armature_add()
    rig = b.context.object
    rig.name = "CourtRig"
    b.ops.object.mode_set(mode="EDIT")
    eb = rig.data.edit_bones
    eb.remove(eb[0])
    for label, (pos, parent) in bones.items():
        bone = eb.new(label)
        bone.head = pos
        bone.tail = Vector(pos) + Vector((0, 0, 0.098))
        if parent:
            bone.parent = eb[parent]
    b.ops.object.mode_set(mode="OBJECT")
    mesh.parent = rig
    mesh.modifiers.new("Skin", "ARMATURE").object = rig
    rig.animation_data_create()

    def clip(label, frames, channels):
        action = b.data.actions.new(label)
        rig.animation_data.action = action
        for key, prop, axis, values in channels:
            bone = rig.pose.bones[key]
            bone.rotation_mode = "XYZ"
            field = {"r": "rotation_euler", "p": "location", "s": "scale"}[prop]
            for frame, v in zip(frames, values):
                getattr(bone, field)[axis] = v
                bone.keyframe_insert(data_path=field, index=axis, frame=frame)
            getattr(bone, field)[axis] = 1 if prop == "s" else 0
        track = rig.animation_data.nla_tracks.new()
        track.name = label
        track.strips.new(label, 0, action)
        track.mute = True
        rig.animation_data.action = None

    b.context.scene.render.fps = 100
    clip(
        "idle",
        [0, 170, 340],
        [("Spine", "s", 1, [1, 1.018, 1]), ("Cloak", "r", 0, [0, 0.046, 0])]
        + (
            [("Wing" + str(s), "r", 1, [0, s * 0.087, 0]) for s in [-1, 1]]
            if consul
            else []
        ),
    )
    clip(
        "blink",
        [0, 320, 327, 335, 410],
        [("Eye" + str(s), "s", 1, [1, 1, 0.07, 1, 1]) for s in [-1, 1]],
    )
    clip(
        "greeting",
        [0, 35, 90, 150],
        [
            ("Forearm1", "r", 0, [0, -0.96, -0.82, 0]),
            ("Digits1", "r", 0, [0, 0.35, 0.08, 0]),
        ],
    )
    clip(
        "command",
        [0, 35, 100],
        [("Shoulder1", "r", 0, [0, -0.39, 0]), ("Hand1", "r", 2, [0, 0.31, 0])],
    )
    if not king:
        gesture = [0, -0.16, -0.2, -0.45, -0.31, -0.36][index]
        clip(
            "attention",
            [0, 42, 90, 140],
            [
                ("Neck", "r", 0, [0, 0.2 if consul else 0.09, 0.08, 0]),
                ("Shoulder1", "r", 0, [0, gesture, gesture, 0]),
                ("Forearm1", "r", 0, [0, -1.25 if sage or herald else -0.3, -0.4, 0]),
                ("Hand1", "r", 2, [0, 0.45 if lady else 0.18, 0, 0]),
            ],
        )
        rig["impactSeconds"] = 0.24
        # Distinct anticipation and rebound while maintaining the shared marker.
        anticipation = [0, 0.405, 0.37, 0.435, 0.394, 0.421][index]
        rebound = [0, 0.034, 0.059, 0.022, 0.043, 0.051][index]
        lift = [0, 8, 5, 12, 11, 7][index]
        for label, frames, values in [
            ("raise", [0, 65], [0, 0.36]),
            ("hold", [0, 80], [0.36, 0.36]),
            ("slam", [0, lift, 24, 34, 48], [0.36, anticipation, -0.015, rebound, 0]),
            ("reset", [0, 50], [0.36, 0]),
        ]:
            clip(
                "banner_" + label,
                frames,
                [
                    ("Shoulder-1", "r", 0, [-2.04 * v for v in values]),
                    ("Forearm-1", "r", 0, [2.04 * v for v in values]),
                    ("Forearm-1", "p", 1, [0.29 * v for v in values]),
                ],
            )
    f.save(name, "characters")


for i in map(int, sys.argv[1:]):
    character(i)
