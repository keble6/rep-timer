def on_button_pressed_a():
    global _set, rep
    music._play_default_background(music.built_in_playable_melody(Melodies.POWER_UP),
        music.PlaybackMode.UNTIL_DONE)
    _set = 1
    for index in range(numSets):
        basic.show_string("S" + str(_set))
        basic.pause(500)
        rep = 1
        for index2 in range(numReps):
            basic.show_string("R" + str(rep))
            music._play_default_background(music.built_in_playable_melody(Melodies.JUMP_UP),
                music.PlaybackMode.UNTIL_DONE)
            basic.pause(repTime)
            music._play_default_background(music.built_in_playable_melody(Melodies.JUMP_DOWN),
                music.PlaybackMode.UNTIL_DONE)
            basic.pause(restTime)
            rep += 1
        _set += 1
    basic.clear_screen()
    music._play_default_background(music.built_in_playable_melody(Melodies.JUMP_DOWN),
        music.PlaybackMode.UNTIL_DONE)
input.on_button_pressed(Button.A, on_button_pressed_a)

rep = 0
_set = 0
restTime = 0
repTime = 0
numSets = 0
numReps = 0
numReps = 8
numSets = 2
repTime = 5000
restTime = 1000