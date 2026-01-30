def on_button_pressed_a():
    _set = 0
    while _set <= numReps - 1:
        basic.show_string("S" + convert_to_text(_set + 1))
        basic.pause(500)
        rep = 0
        while rep <= numSets - 1:
            basic.show_number(rep + 1)
            basic.pause(repTime)
            rep += 1
        _set += 1
input.on_button_pressed(Button.A, on_button_pressed_a)

repTime = 0
numSets = 0
numReps = 0
numReps = 4
numSets = 3
repTime = 5000