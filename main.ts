input.onButtonPressed(Button.A, function () {
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
    for (let _set = 0; _set <= numReps - 1; _set++) {
        basic.showString("S" + (_set + 1))
        basic.pause(500)
        for (let rep = 0; rep <= numSets - 1; rep++) {
            basic.showNumber(rep + 1)
            music._playDefaultBackground(music.builtInPlayableMelody(Melodies.JumpUp), music.PlaybackMode.UntilDone)
            basic.pause(repTime)
            music._playDefaultBackground(music.builtInPlayableMelody(Melodies.JumpDown), music.PlaybackMode.UntilDone)
            basic.pause(restTime)
        }
    }
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.PowerDown), music.PlaybackMode.UntilDone)
    basic.clearScreen()
})
let restTime = 0
let repTime = 0
let numSets = 0
let numReps = 0
numReps = 8
numSets = 2
repTime = 5000
restTime = 1000
