"use strict";
var currentCase;
var currentMotherboard;
var currentCPU;
var currentRAM;
var currentGPU;
var currentPSU;
const caseHtmlElement = document.getElementById("currentCaseHTML");
const motherboardHtmlElement = document.getElementById("currentMBHTML");
const cpuHtmlElement = document.getElementById("currentCPUHTML");
const ramHtmlElement = document.getElementById("currentRAMHTML");
const gpuHtmlElement = document.getElementById("currentGPUHTML");
const psuHtmlElement = document.getElementById("currentPSUHTML");
const compTableHtmlElement = document.getElementById("componentsTable");
console.log(caseHtmlElement);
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
// end testing segment
function addOrReplaceComponent(component) {
    if (component.type === "case") {
        currentCase = component;
        caseHtmlElement.innerText = currentCase.model;
    }
    else if (component.type === "motherboard") {
        currentMotherboard = component;
        motherboardHtmlElement.innerText = currentMotherboard.model;
    }
    else if (component.type === "cpu") {
        currentCPU = component;
        cpuHtmlElement.innerText = currentCPU.model;
    }
    else if (component.type === "ram") {
        currentRAM = component;
        ramHtmlElement.innerText = currentRAM.model;
    }
    else if (component.type === "gpu") {
        currentGPU = component;
        gpuHtmlElement.innerText = currentGPU.model;
    }
    else if (component.type === "psu") {
        currentPSU = component;
        psuHtmlElement.innerText = currentPSU.model;
    }
    console.log(`LOG: Přidán komponent typu [${component.type}], model: "${component.model}"`);
}
function showComponentType(component) {
    console.log(`LOG: Měnění listu na komponenty: ${component}`);
    // zkontrolovat předem kompatibilitu
}
