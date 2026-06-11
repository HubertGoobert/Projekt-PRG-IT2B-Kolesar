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
const warningTableHTMLElement = document.getElementById("warningTable") as HTMLElement;

const currentPriceHTML = document.getElementById("currentPriceHTML") as HTMLElement;
const currentPowerHTML = document.getElementById("currentPowerHTML") as HTMLElement;
const currentPerformanceHTML = document.getElementById("currentPerformanceHTML") as HTMLElement;


console.log(caseHtmlElement)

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
    updateComponentList();
}

function updateComponentList(): void {
    compTableHtmlElement.innerHTML = "<tr><th>Název</th><th>Cena</th><th>Spotřeba</th></tr>";
    for (let compElement of componentsInList) {
        var newElm = document.createElement("tr");
        console.log(compElement.componentLink);
        newElm.innerHTML = `<td>${compElement.name}</td>
                    <td>${compElement.price} USD</td>
                    <td>${compElement.power}W</td>`;
        const btnTd = document.createElement("td");
        const btn = document.createElement("button");
        btn.textContent = "Vybrat";
        btn.addEventListener("click", () => addOrReplaceComponent(compElement.componentLink));
        btnTd.appendChild(btn);
        newElm.appendChild(btnTd);
        compTableHtmlElement.appendChild(newElm);
    }
    console.log(componentsInList)

    // update ostatních věcí
    // PSU budget
    currentPowerHTML.innerText = `${(currentCPU ? currentCPU.power : 0) +
                                                        (currentGPU ? currentGPU.power : 0) +
                                                        (currentMotherboard ? currentMotherboard.power : 0) +
                                                        (currentRAM ? currentRAM.power : 0) +
                                                        (currentCase ? currentCase.power : 0)}W / ${currentPSU ? currentPSU.wattage : 0}W`;

    // cena
    currentPriceHTML.innerText = `Cena: ${(currentCPU ? currentCPU.price : 0) +                                                        
                                                        (currentGPU ? currentGPU.price : 0) +
                                                        (currentMotherboard ? currentMotherboard.price : 0) +
                                                        (currentRAM ? currentRAM.price : 0) +
                                                        (currentCase ? currentCase.price : 0) +
                                                        (currentPSU ? currentPSU.price : 0)} USD`;

    // výkon
    const performancenum:number = (currentCPU ? currentCPU.cores * currentCPU.frequency_GHz : 0) +(currentGPU ? currentGPU.cores * currentGPU.frequency_GHz : 0);
    var performanceStr = "";
    if (performancenum > 0 && performancenum < 1000) {
        performanceStr = "Velmi slabý";
    } else if (performancenum >= 1000 && performancenum < 4000) {
        performanceStr = "Slabý";
    } else if (performancenum >= 4000 && performancenum < 6000) {
        performanceStr = "Dobrý";
    } else if (performancenum >= 6000 && performancenum < 10000) {
        performanceStr = "Velmi dobrý";
    }
    currentPerformanceHTML.innerText = performanceStr;

    // Config completed?

    if (currentCPU && currentGPU && currentMotherboard && currentRAM && currentCase && currentPSU) {
        console.log("yayyy");
    } else {
    }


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