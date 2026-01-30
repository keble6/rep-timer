input.onButtonPressed(Button.A, function () {
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
    _set = 1
    for (let index = 0; index < numSets; index++) {
        basic.showString("S" + _set)
        basic.pause(500)
        rep = 1
        for (let index = 0; index < numReps; index++) {
            basic.showString("R" + rep)
            music._playDefaultBackground(music.builtInPlayableMelody(Melodies.JumpUp), music.PlaybackMode.UntilDone)
            basic.pause(repTime)
            music._playDefaultBackground(music.builtInPlayableMelody(Melodies.JumpDown), music.PlaybackMode.UntilDone)
            basic.pause(restTime)
            rep += 1
        }
        _set += 1
    }
    basic.clearScreen()
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.JumpDown), music.PlaybackMode.UntilDone)
})
let rep = 0
let _set = 0
let restTime = 0
let repTime = 0
let numSets = 0
let numReps = 0
numReps = 8
numSets = 2
repTime = 5000
restTime = 1000
