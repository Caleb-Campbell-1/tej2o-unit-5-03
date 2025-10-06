// Copyright (c) 2025 MTHS All rights reserved
// 
// Created by: Caleb Campbell
// 
// Created on: Oct 2025
// 
// This program turns an LED on and off
basic.clearScreen()
basic.showIcon(IconNames.Happy)

input.onButtonPressed(Button.A, function () {
    pins.digitalWritePin(DigitalPin.P1, 1)
    // This turns on an LED
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.B, function () {
    // This turns off an LED
    basic.showIcon(IconNames.No)
    pins.digitalWritePin(DigitalPin.P1, 0)
})

