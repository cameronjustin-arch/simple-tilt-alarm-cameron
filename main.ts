input.onGesture(Gesture.Shake, function () {
    basic.showIcon(IconNames.Angry)
    music.play(music.stringPlayable("A G - D A E D C ", 140), music.PlaybackMode.UntilDone)
})
