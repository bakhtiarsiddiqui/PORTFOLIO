"""Court costume plates and weighted character assemblies. Z up, faces -Y."""
import forge as f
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
    gem(jewel, 0, -width - 0.03, chest - 0.035, 0.105, 0.112)
    if ice or king or herald:
        for j in range(5):
            h = hip + 0.19 + j * 0.093
            for s in [-1, 1]:
                rod(
                    trim,
                    (0, -width - 0.025, h),
                    (s * width * 0.77, -width * 0.77, h + 0.145),
                    0.016,
                    0.027,
                )
                rod(
                    coat,
                    (0, -width - 0.023, h + 0.039),
                    (s * width * 0.77, -width * 0.75, h + 0.18),
                    0.047,
                    0.04,
                )
                if ice:
                    rod(
                        "ice",
                        (s * 0.06, -width - 0.05, h + 0.035),
                        (s * width * 0.62, -width * 0.83, h + 0.13),
                        0.009,
                        0.004,
                    )
        for s in [-1, 1]:
            for j in range(7):
                x = s * (0.08 + j * 0.039)
                oval(
                    trim,
                    x,
                    -width - 0.038,
                    chest - 0.04 + j * 0.017,
                    0.016,
                    0.015,
                    0.017,
                )
    bind("Cloak", (0, 0.11, chest), "Spine")
    for i in range(15):
        t = (i - 7) / 7
        rod(
            "velvet" if king else coat,
            (t * width, 0.14, chest + 0.1),
            (t * (0.77 if king or lady else 0.52), 0.29 + 0.11 * cos(t * 5), 0.08),
            0.078,
            0.106,
        )
    if lady or consul:
        for j in range(4):
            z = 0.055 + j * 0.24
            r = (0.65 if lady else 0.47) - j * 0.079
            spire("ink" if j % 2 else coat, 0, 0, z, r, 0.51, r - 0.19, 24)
            spire(trim, 0, 0, z, r + 0.006, 0.024, r - 0.006, 24)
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
    oval(coat if helmet else "skin", 0, -0.04, face, 0.21, 0.197, 0.264)
    if helmet:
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
            if ice:
                for j in range(3):
                    rod(
                        "ice",
                        (s * 0.17, 0.04, face),
                        (s * (0.32 + 0.068 * j), 0.17, face + 0.34 - j * 0.105),
                        0.048,
                        0,
                        5,
                    )
        rod(trim, (0, -0.235, face - 0.18), (0, -0.225, face + 0.31), 0.025, 0.053)
        if herald:
            oval("wine", 0, 0.13, face + 0.32, 0.075, 0.36, 0.19)
    else:
        oval(hair, 0, 0.031, face + 0.07, 0.236, 0.215, 0.253)
        for j in range(13):
            t = (j - 6) / 6
            rod(
                hair,
                (t * 0.16, -0.067, face + 0.221),
                (
                    t * 0.252 + 0.02,
                    -0.244 + 0.11 * abs(t),
                    face + 0.078 - 0.176 * abs(t) ** 4 + 0.03 * sin(j * 3),
                ),
                0.069,
                0.004,
            )
        for s in [-1, 1]:
            for j in range(4):
                rod(
                    hair,
                    (s * 0.182, j * 0.045 - 0.087, face + 0.1),
                    (
                        s * (0.236 + 0.022 * j),
                        0.018 + j * 0.05,
                        face - (0.65 if lady or consul else 0.26),
                    ),
                    0.067,
                    0.006,
                )
            rod(
                "ink",
                (s * 0.033, -0.232, face + 0.035),
                (s * 0.151, -0.182, face + 0.078),
                0.012,
                0.005,
            )
            gem(trim, s * 0.208, -0.073, face - 0.154, 0.034, 0.064)
            if sage:
                ring("inlay", s * 0.087, -0.265, face - 0.007, 0.075, 0.007)
        oval("skin", 0, -0.234, face - 0.067, 0.019, 0.022, 0.03)
        oval("wine", 0, -0.213, face - 0.141, 0.046, 0.008, 0.009)
    if king or lady:
        spire(trim, 0, 0, face + 0.169, 0.251, 0.083, 0.27, 20)
        for i in range(14):
            t = i * pi / 7
            rod(
                trim,
                (0.247 * sin(t), -0.247 * cos(t), face + 0.22),
                (0.31 * sin(t), -0.31 * cos(t), face + 0.33 + 0.16 * (i % 2)),
                0.052,
                0,
                5,
            )
        gem(jewel, 0, -0.279, face + 0.24, 0.06, 0.079)
    for s in [-1, 1]:
        bind("Eye" + str(s), (s * 0.085, -0.215, face - 0.013), "Head")
        oval("ink", s * 0.085, -0.224, face - 0.009, 0.077, 0.015, 0.036, -s * 0.18)
        oval(
            "ice" if ice else "pearl" if herald else "silk",
            s * 0.085,
            -0.233,
            face - 0.015,
            0.066,
            0.012,
            0.026,
            -s * 0.18,
        )
        if not helmet:
            oval(jewel, s * 0.085, -0.248, face - 0.015, 0.023, 0.009, 0.026)
            oval("ink", s * 0.085, -0.256, face - 0.015, 0.011, 0.005, 0.019)
        side = str(s)
        knee = (s * 0.234, -0.65, hip - 0.058) if king else (s * 0.17, 0, 0.604)
        foot = (knee[0], knee[1] - 0.09, 0.135)
        bind("Thigh" + side, (s * 0.14, 0, hip))
        rod("onyx", (s * 0.14, 0, hip), knee, 0.155, 0.124)
        bind("Shin" + side, knee, "Thigh" + side)
        rod(coat, knee, foot, 0.134, 0.084)
        oval(trim, *knee, 0.135, 0.146, 0.155)
        oval(
            "onyx",
            foot[0],
            foot[1] - (0.015 if consul or lady else 0.087),
            0.111,
            0.117,
            0.215,
            0.109,
        )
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
            for j in range(12):
                rod(
                    "ink" if j % 2 else "basalt",
                    (s * 0.26, 0.21, chest - 0.025 * j),
                    (s * (1.14 - 0.037 * j), 0.38, chest + 0.82 - 0.162 * j),
                    0.113,
                    0.003,
                )
        shoulder = (s * width, 0, chest)
        elbow = (
            s * (0.71 if king else width + 0.12),
            -0.14,
            chest - (0.17 if king else 0.36),
        )
        hand = (
            elbow[0],
            -0.68 if king else -0.46,
            elbow[2] + (-0.004 if king else 0.107),
        )
        bind("Shoulder" + side, shoulder, "Spine")
        rod(coat, shoulder, elbow, 0.131, 0.107)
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
        if king or ice or herald:
            for j in range(4):
                rod(
                    trim if not ice else "ice",
                    (s * (width + 0.088), -0.012, chest + 0.083),
                    (s * (width + 0.206 + j * 0.075), 0.024, chest + 0.385 - j * 0.056),
                    0.075,
                    0,
                    5,
                )
        bind("Forearm" + side, elbow, "Shoulder" + side)
        rod("onyx", elbow, hand, 0.113, 0.071)
        rod(
            trim,
            Vector(elbow).lerp(Vector(hand), 0.69),
            Vector(elbow).lerp(Vector(hand), 0.76),
            0.102,
        )
        bind("Hand" + side, hand, "Forearm" + side)
        oval(coat, *hand, 0.091, 0.101, 0.091)
        bind("Digits" + side, hand, "Hand" + side)
        for j in range(4):
            rod(
                trim if ice else "onyx",
                (hand[0] + 0.036 * (j - 1.5), hand[1] - 0.043, hand[2]),
                (hand[0] + 0.038 * (j - 1.5), hand[1] - 0.14, hand[2] - 0.064),
                0.024,
                0.004 if ice else 0.018,
            )
        if s < 0 and not king:
            bind("BannerGrip", hand, "Hand-1")
            a, y, h = hand
            rod(trim, (a, y, 0.02), (a, y, 2.86), 0.031)
            rod(trim, (a - 0.85, y, 2.52), (a + 0.09, y, 2.52), 0.027)
            gem(jewel, a, y, 2.79, 0.085, 0.125)
            box(coat, a - 0.42, y, 1.991, 0.76, 0.023, 1.044)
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
        [("Shoulder1", "r", 0, [0, 0.47, 0]), ("Hand1", "r", 2, [0, 0.31, 0])],
    )
    if not king:
        gesture = [0, 0.28, -0.2, -0.45, -0.31, -0.36][index]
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
        for label, frames, values in [
            ("raise", [0, 65], [0, 0.36]),
            ("hold", [0, 80], [0.36, 0.36]),
            ("slam", [0, 24, 48], [0.36, -0.015, 0]),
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
