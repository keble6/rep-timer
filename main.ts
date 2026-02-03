input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    Set = 1
    for (let index = 0; index < numSets; index++) {
        doRep()
        Set += 1
    }
    basic.showIcon(IconNames.Yes)
})
function doRep () {
    Rep = 1
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
    for (let index = 0; index < numReps; index++) {
        basic.showString("S" + Set + "R" + Rep)
        music._playDefaultBackground(music.builtInPlayableMelody(Melodies.JumpUp), music.PlaybackMode.UntilDone)
        basic.pause(repTime)
        music._playDefaultBackground(music.builtInPlayableMelody(Melodies.JumpDown), music.PlaybackMode.UntilDone)
        basic.pause(restTime)
        Rep += 1
    }
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.PowerDown), music.PlaybackMode.UntilDone)
    basic.pause(interRepTime)
}
let Rep = 0
let Set = 0
let interRepTime = 0
let restTime = 0
let repTime = 0
let numSets = 0
let numReps = 0
numReps = 4
numSets = 2
repTime = 5000
restTime = 1000
interRepTime = 10000
