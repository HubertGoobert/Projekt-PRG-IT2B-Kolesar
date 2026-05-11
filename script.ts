var currentCase
var currentMotherboard
var currentCPU
var currentRAM
var currentGPU
var currentPSU




//test logiky





currentCase = case2;
currentMotherboard = motherboard2;
currentCPU = cpu2;
currentRAM = ram2;
currentGPU = gpu2;
currentPSU = psu2;

console.log(currentCase.fitsGPU(currentGPU) + " Fits GPU");
console.log(currentCase.fitsMB(currentMotherboard) + " Fits Motherboard");
console.log(currentMotherboard.CPUcompatible(currentCPU) + " CPU Compatible");
console.log(currentMotherboard.PCIecompatible(currentGPU) + " PCIe Compatible");
console.log(currentMotherboard.RAMcompatible(currentRAM) + " RAM Compatible");
console.log(currentPSU.checkPowerBudget(currentCPU, currentGPU, currentMotherboard, currentRAM, currentCase) + " Power Budget");