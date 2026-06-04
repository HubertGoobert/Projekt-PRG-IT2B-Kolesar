var currentCase
var currentMotherboard
var currentCPU
var currentRAM
var currentGPU
var currentPSU

var componentsInList:any = [];


const caseHtmlElement = document.getElementById("currentCaseHTML") as HTMLElement;
const motherboardHtmlElement = document.getElementById("currentMBHTML") as HTMLElement;
const cpuHtmlElement = document.getElementById("currentCPUHTML") as HTMLElement;
const ramHtmlElement = document.getElementById("currentRAMHTML") as HTMLElement;
const gpuHtmlElement = document.getElementById("currentGPUHTML") as HTMLElement;
const psuHtmlElement = document.getElementById("currentPSUHTML") as HTMLElement;

const compTableHtmlElement = document.getElementById("componentsTable") as HTMLElement;


console.log(caseHtmlElement)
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

function addOrReplaceComponent(component: any) {
    if (component.type === "case") {
        currentCase = component as pc_case;
        caseHtmlElement.innerText = currentCase.model
    }
    else if (component.type === "motherboard") {
        currentMotherboard = component as motherboard;
        motherboardHtmlElement.innerText = currentMotherboard.model
    }
    else if (component.type === "cpu") {
        currentCPU = component as cpu;
        cpuHtmlElement.innerText = currentCPU.model
    }
    else if (component.type === "ram") {
        currentRAM = component as ram;
        ramHtmlElement.innerText = currentRAM.model
    }
    else if (component.type === "gpu") {
        currentGPU = component as gpu;
        gpuHtmlElement.innerText = currentGPU.model
    }
    else if (component.type === "psu") {
        currentPSU = component as psu;
        psuHtmlElement.innerText = currentPSU.model
    }
    console.log(`LOG: Přidán komponent typu [${component.type}], model: "${component.model}"`);
}

function updateComponentList(): void {
    compTableHtmlElement.innerHTML = "<tr><th>Název</th><th>Cena</th><th>Spotřeba</th></tr>";
    for (let compElement of componentsInList) {
        var newElm = document.createElement("tr");
        console.log(compElement.componentLink);
        newElm.innerHTML = `<td>${compElement.name}</td>
                            <td>${compElement.price} Kč</td>
                            <td>${compElement.power}W</td>
                            <td><button onclick="addOrReplaceComponent(compElement.componentLink)">Vybrat</button></td>`;
        compTableHtmlElement.appendChild(newElm);
    }
    console.log(componentsInList)
}

function addComponentToList(component: component): void {
    componentsInList.push({name: component.model, price: component.price, power: component.power, componentLink: component});
}

function showComponentType(type: string):void {
    componentsInList = [];
    
    if (type === "case") {
        for (const listCase of pc_case_all) {
            addComponentToList(listCase);
        }
    } else if (type === "motherboard") {
        for (const listMB of motherboard_all) {
            addComponentToList(listMB);
        }
    } else if (type === "cpu") {
        for (const listCPU of cpu_all) {
            addComponentToList(listCPU);
        }
    } else if (type === "ram") {
        for (const listRAM of ram_all) {
            addComponentToList(listRAM);
        }
    } else if (type === "gpu") {
        for (const listGPU of gpu_all) {
            addComponentToList(listGPU);
        }
    } else if (type === "psu") {
        for (const listPSU of psu_all) {
            addComponentToList(listPSU);
        }
    }
    updateComponentList();
}






updateComponentList();