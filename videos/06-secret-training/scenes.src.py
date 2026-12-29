# id, anchor, motion, chars, sprout, prompt
# Build scenes.json: python3 videos/06-secret-training/scenes.src.py
# Anchors avoid number words (Whisper may write them as digits).
import json, pathlib

S = [
("What if you secretly trained", "zoom-in", [], True, "Sprout standing in a dark school library at night, lit by a mysterious green glow coming from behind a bookshelf, eyes wide with curiosity."),
("in one single night", "zoom-in-slow", [], True, "A split image: on the left Sprout as he is now, on the right the same Sprout glowing with golden energy in a martial-arts stance, a big full moon behind both."),
("Nobody would know. Not your parents", "pan-right", [], True, "Sprout at the family dinner table smiling innocently while his cartoon mom and dad eat spaghetti, completely unaware, a tiny golden sparkle around Sprout."),
("Not your best friend", "zoom-in", ["milo"], True, "Sprout and Milo walking to school side by side, Milo chatting happily, Sprout with a small secret smirk."),
("Not even your crush", "zoom-in", ["ava"], True, "Ava walking past Sprout in a school hallway, Sprout watching her with a dreamy look, a tiny pink heart over his head."),
("It starts on a Tuesday", "zoom-out", [], False, "A cozy school library in the late afternoon, tall wooden bookshelves, warm sunbeams with floating dust, empty reading tables."),
("Behind the dusty encyclopedias", "zoom-in", [], True, "Sprout pulling a row of old dusty encyclopedias off a shelf, discovering a small round green door hidden in the wall behind them, glowing softly."),
("You've walked past this wall", "zoom-in-slow", [], False, "Close-up of a small round wooden green door with a brass knob set into a library wall, soft green light leaking out from the cracks."),
("That door was not there yesterday", "zoom-in", [], True, "Sprout doing a double-take at the little green door, rubbing his eyes, a question mark over his head."),
("You open it. Inside", "zoom-out", [], True, "Sprout from behind, opening the little green door, a breathtaking view inside: a huge glowing temple on a mountaintop floating above the clouds, golden light pouring out."),
("And sitting on a cushion", "zoom-in", ["turtle"], False, "Inside a peaceful mountain temple, a tiny old turtle in a robe sits on a red cushion sipping tea from a tiny cup, eyes closed calmly."),
("He looks at you and says", "zoom-in", ["turtle"], True, "The tiny old turtle master opening one eye and pointing at Sprout with his walking stick, Sprout standing nervously in the temple doorway."),
("In here, one night is", "zoom-in-slow", ["turtle"], False, "The turtle master holding up a glowing magical hourglass where the sand swirls like a galaxy, stars and moons spinning inside it."),
("Out there, nobody will even notice", "pan-left", [], False, "Through the little green door, the quiet empty school library at night, a wall clock with frozen hands, everything still."),
("You think, I'll just stay", "zoom-in", [], True, "Sprout shrugging with a confident little grin, holding up one finger, as if to say just one night."),
("Year one is a disaster", "zoom-out", ["turtle"], True, "A temple training courtyard; Sprout in a white training outfit trying to stand in a fighting pose and wobbling, the turtle watching."),
("The turtle asks you to do one push-up", "zoom-in", ["turtle"], True, "Sprout on the stone floor shaking with effort halfway down in a push-up, sweat flying, the turtle tapping his walking stick."),
("Then you lie on the floor", "zoom-in", [], True, "Sprout lying flat on his face on the temple floor, totally exhausted, a little white flag sticking out of his hand."),
("The turtle laughs so hard", "zoom-in", ["turtle"], False, "The tiny turtle master laughing hysterically, rolling backward off his red cushion with his little legs in the air, tea spilling."),
("But you come back the next morning", "pan-right", [], True, "Sprout getting back up at sunrise in the temple courtyard, determined face, tying a white headband around his head."),
("And the next one. And the next one", "zoom-out", [], True, "A montage of sunrises over the floating mountain temple; Sprout training in each one, the seasons changing from cherry blossoms to snow."),
("you can do a hundred push-ups", "zoom-in", [], True, "Sprout doing fast one-handed push-ups on the temple floor, a little counter of tally marks on the wall behind him, confident grin."),
("you can catch a fly with chopsticks", "zoom-in-slow", [], True, "Close-up of Sprout calmly catching a tiny buzzing fly in midair with wooden chopsticks, eyes closed, totally focused."),
("you learn the sword", "zoom-in", [], True, "Sprout practicing with a wooden training sword, slicing a falling cherry blossom petal perfectly in half, motion lines."),
("kung fu", "zoom-in", [], True, "Sprout in a dynamic kung fu flying kick in the temple courtyard, his white headband flying, dust swirling."),
("you learn the piano, and you finally beat", "pan-right", ["turtle"], True, "Inside the temple, Sprout sitting at a chessboard across from the turtle master, Sprout smiling as he makes the winning move, a piano in the background."),
("He flips the board", "zoom-in", ["turtle"], False, "The tiny turtle master angrily flipping a chessboard into the air, chess pieces flying everywhere, steam puffing from his ears."),
("you speak fourteen languages", "zoom-out", [], True, "Sprout surrounded by floating colorful speech bubbles containing only simple symbols and flag-like shapes, holding a stack of books."),
("you learn to cook a perfect omelet", "zoom-in", [], True, "Sprout blindfolded flipping a perfect golden omelet high in the air from a pan, a temple kitchen behind him."),
("you can run up a waterfall", "zoom-out", [], True, "Sprout running straight up the face of a huge waterfall on the mountainside, water splashing, a rainbow in the mist."),
("the turtle bows to you", "zoom-in", ["turtle"], True, "In the temple at golden sunset, the tiny turtle master bowing deeply to Sprout, Sprout bowing back respectfully."),
("That's when you know it's time", "zoom-out", [], True, "Sprout walking toward the little green door glowing at the edge of the temple, looking back over his shoulder one last time."),
("You open the little green door, step back", "zoom-in", [], True, "Sprout stepping out of the little green door back into the dark school library at night, green light behind him."),
("look at the clock", "zoom-in-slow", [], False, "Close-up of a round school library wall clock in the dark, its hands showing just a few minutes later."),
("It's still Tuesday", "zoom-in", [], True, "Sprout staring at the clock in disbelief with his mouth open, hands on his head."),
("You look in the mirror", "zoom-in", [], True, "Sprout looking at his reflection in a school bathroom mirror, the same small kid in the teal hoodie, touching his own face."),
("But inside, you've lived", "zoom-in-slow", [], True, "Sprout's reflection in the mirror showing a calm, wise glowing version of himself, golden aura, while the real Sprout looks ordinary."),
("And nobody knows", "zoom-out", [], True, "Sprout walking out of the school at night under the streetlights with his hands in his hoodie pocket, smiling secretly."),
("The next day is gym class", "zoom-out", [], False, "A bright school gym with basketball hoops, kids in gym clothes, a coach with a whistle."),
("And the biggest kid in school", "zoom-in", ["dex"], False, "Dex, a huge burly cartoon kid, cracking his knuckles with a smug grin in the school gym, towering over everyone."),
("He shoves your shoulder", "zoom-in", ["dex"], True, "Dex shoving Sprout's shoulder and pointing at him aggressively, Sprout calm and unbothered."),
("The whole class gathers around", "zoom-out", ["dex", "kids"], True, "A crowd of kids gathered in a circle around a table in the gym, Sprout and Dex facing each other at the table, everyone excited."),
("Dex puts his elbow on the table", "zoom-in", ["dex"], True, "Sprout and Dex starting an arm-wrestling match, hands clasped, Dex's arm twice as thick as Sprout's."),
("He pushes as hard as he can", "zoom-in", ["dex"], True, "Dex straining with all his might in the arm-wrestle, veins popping, face turning bright red, Sprout's arm not moving at all."),
("Then purple", "zoom-in-slow", ["dex"], False, "Close-up of Dex's face turned purple with effort, cheeks puffed, sweat pouring, eyes bulging."),
("You yawn", "zoom-in", ["dex"], True, "Sprout yawning lazily with one hand over his mouth while still holding Dex's arm completely still in the arm-wrestle."),
("Then you slowly put his hand down", "zoom-in", ["dex"], True, "Sprout gently pressing Dex's hand flat onto the table, Dex's jaw dropping in shock."),
("Somebody drops a basketball", "zoom-out", ["kids"], False, "The crowd of kids in the gym completely frozen in shock with open mouths, a basketball bouncing away on the floor."),
("At lunch, the chess club", "zoom-out", ["chessclub"], False, "A school cafeteria with a long table of twelve chessboards set up, chess club kids in sweater vests ready to play."),
("You sit down and ask", "zoom-in", ["chessclub"], True, "Sprout sitting down at the end of the long chess table, gesturing at all the boards, the chess club kids laughing at him."),
("Then you put on a blindfold", "zoom-in", [], True, "Sprout tying a black blindfold over his eyes, calm confident smile, a chessboard in front of him."),
("Twelve boards", "pan-right", ["chessclub"], True, "Sprout blindfolded walking down the long row of chessboards, moving pieces on each board as he passes, chess club kids sweating."),
("checkmates in eleven minutes", "zoom-out", ["chessclub"], True, "All the chess club kids slumped over their boards in defeat, kings tipped over on every board, Sprout standing blindfolded at the end."),
("The chess club captain just quietly", "zoom-in", ["chessclub"], True, "The chess club captain, a kid with glasses and a sweater vest, silently handing Sprout a shiny gold chess trophy, eyes watery."),
("And then it happens", "zoom-out", [], False, "A busy school hallway with lockers, kids walking to class, bright morning light."),
("is carrying a giant stack of books", "zoom-in", ["ava"], False, "Ava walking down the school hallway carrying a giant wobbling tower of books up to her chin."),
("She trips", "zoom-in", ["ava"], False, "Ava tripping on her shoelace, the tall stack of books starting to tip over, her mouth open in surprise."),
("books go flying into the air", "zoom-out", ["ava"], False, "A dozen books flying through the air in slow motion in the hallway, pages flapping, Ava falling backward."),
("And you catch every single one", "zoom-in", ["ava"], True, "Sprout moving at lightning speed with motion blur lines, catching books in midair one after another, Ava frozen mid-fall."),
("Before a single book hits the floor", "zoom-in-slow", [], True, "Sprout standing perfectly balanced holding a neat tall stack of books on one hand, a single book still spinning down that he catches with his foot."),
("In order. Alphabetically", "zoom-in", [], False, "Close-up of a neat stack of colorful books with perfectly lined-up spines, a little sparkle on top."),
("Ava stares at you", "zoom-in", ["ava"], True, "Ava staring at Sprout with huge sparkling eyes and pink cheeks, Sprout holding out the stack of books to her."),
("She says, \"Who ARE you", "zoom-in-slow", ["ava"], True, "Close-up of Ava, amazed and curious, hands on her cheeks, a question mark sparkling above her head."),
("And you have no idea what to say", "zoom-in", ["ava"], True, "Sprout frozen and blushing bright red in front of Ava, mouth opening and closing like a fish, sweat drops flying."),
("But there's one person who isn't impressed", "zoom-in", ["milo"], False, "Milo leaning against a locker at the end of the hallway with his arms crossed, watching with a sad, quiet face."),
("And on the bus ride home", "pan-right", ["milo"], True, "Sprout and Milo sitting side by side on a yellow school bus at sunset, Milo looking out the window, Sprout looking at him."),
("You're different", "zoom-in-slow", ["milo"], False, "Close-up of Milo on the bus, looking down sadly, golden sunset light on his face."),
("It's like you grew up without me", "zoom-in", ["milo"], True, "Milo turning to Sprout on the bus with hurt eyes; Sprout's face falling as he realizes, a small gray cloud above them."),
("And he's right", "zoom-in", [], True, "Sprout alone in his bedroom at night sitting on his bed looking at an old photo of him and Milo laughing as little kids."),
("but you forgot all your inside jokes", "zoom-in-slow", ["milo"], True, "A dreamy faded memory bubble showing Sprout and Milo as younger kids laughing so hard they fall over, the bubble cracking and fading."),
("you left your best friend behind", "zoom-out", ["milo"], True, "Sprout walking up a tall mountain path toward the glowing temple, Milo left small and far away at the bottom of the path."),
("That night, you go back to the library", "zoom-in", [], True, "Sprout walking into the dark school library at night with a flashlight, determined face."),
("You knock on the little green door", "zoom-in", [], True, "Sprout knocking on the little round glowing green door in the library wall."),
("Milo is standing right next to you", "zoom-out", ["milo"], True, "Sprout and Milo standing side by side in front of the little glowing green door, Milo holding a flashlight and grinning excitedly."),
("The turtle looks at the two of you", "zoom-in", ["turtle"], False, "Inside the mountain temple, the tiny turtle master smiling warmly and pouring tea into a second little cup next to the first."),
("Milo looks at you and says", "zoom-in", ["milo"], True, "Sprout and Milo in the temple doorway; Milo turning to Sprout with raised eyebrows and a big hopeful grin."),
("Together this time", "zoom-in", ["milo"], True, "Sprout and Milo doing their secret handshake together in front of the glowing temple, both laughing."),
("The door closes behind you", "zoom-out", [], False, "The little green door in the library wall swinging shut, the green glow fading, the dark library quiet again."),
("And on Wednesday morning", "pan-right", ["milo"], True, "Sprout and Milo walking into school on a sunny morning side by side, looking exactly like normal kids but with a tiny secret golden glow around them."),
("And they are still laughing", "zoom-in", ["milo"], True, "Sprout and Milo cracking up laughing in the school hallway, Milo bent over, Sprout wiping tears of laughter, other kids looking confused."),
("So here's my question for you", "zoom-in", [], True, "Sprout looking directly at the viewer with a friendly grin, holding up a little glowing green door key."),
("Tell me in the comments", "zoom-out", ["milo", "turtle", "ava"], True, "Sprout, Milo, Ava and the tiny turtle master waving goodbye at the viewer in front of the floating mountain temple at sunset."),
]
CHARS = {
 "milo": "Milo (Sprout's best friend): a tall, lanky cartoon character in the same simple round-headed style, light brown skin, messy dark curly hair, red hoodie, khaki pants.",
 "ava": "Ava (Sprout's crush): a cartoon girl with the same round peach head style, long black hair in a high ponytail, a red headband and a purple sweater.",
 "turtle": "The turtle master: a tiny, very old cartoon turtle with a green shell, a long white beard and bushy white eyebrows, wearing a small red-and-gold robe, holding a little wooden walking stick.",
 "dex": "Dex (the school bully): a huge burly cartoon kid in the same round-headed style, buzz-cut hair, a gray tank top and red gym shorts.",
 "chessclub": "The chess club: cartoon kids in the same round-headed style wearing sweater vests and glasses.",
 "kids": "Classmates: a mix of cartoon kids in the same round-headed style in colorful gym clothes.",
}
STYLE = "Style: flat 2D cartoon illustration in exactly the same art style as the reference: bold dark outlines, soft cel shading, bright saturated colors, clean simple backgrounds. Wide 16:9 frame."
SPROUT = " Keep Sprout identical to the reference: smooth round peach-colored head, big expressive eyes, small eyebrows, no nose, a small green plant sprout with two leaves on top of his head, teal zip-up hoodie, dark jeans, white sneakers (unless the scene puts him in a training outfit)."

def prompt(sprout, chars, scene):
    head = ("Scene illustration for an animated YouTube story. Image 1 (the reference) is the character sheet for Sprout: it provides his exact design and the art style. Draw one single scene with Sprout appearing exactly once."
            if sprout else
            "Scene illustration for an animated YouTube story. Image 1 (the reference) provides the art style only. Sprout does NOT appear in this scene.")
    parts = [head, STYLE + (SPROUT if sprout else "")]
    if chars:
        parts.append("Characters: " + " ".join(CHARS[c] for c in chars))
    parts += ["Scene: " + scene, "Constraints: no text, no letters, no logos, no watermark."]
    return "\n\n".join(parts)

if __name__ == "__main__":
    out = {"title": "What If You Secretly Trained for 10 Years?", "scenes": [
        {"id": i, "anchor": a, "motion": m, "chars": c, "sprout": sp, "prompt": prompt(sp, c, p)}
        for i, (a, m, c, sp, p) in enumerate(S, 1)]}
    path = pathlib.Path(__file__).with_name("scenes.json")
    path.write_text(json.dumps(out, indent=2, ensure_ascii=False))
    print(len(S), "scenes ->", path)
