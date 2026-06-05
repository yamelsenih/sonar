let distancia = 0
basic.forever(function () {
    // Lee la distancia en centímetros usando el pin 0 para Trig y 1 para Echo
    distancia = sonar.ping(
    DigitalPin.P5,
    DigitalPin.P4,
    PingUnit.Centimeters
    )
    if (distancia > 50) {
        basic.showIcon(IconNames.Heart)
    } else {
        basic.showIcon(IconNames.StickFigure)
    }
})
