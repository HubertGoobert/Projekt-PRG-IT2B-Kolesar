var currentCase
var currentMotherboard
var currentCPU
var currentRAM
var currentGPU
var currentPSU

// variables pro přítomné komponenty

var componentsInList:any = [];

// tabulka pro část výběrového rozhraní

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

// html elementy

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

// přidání nebo nahrazení částí

function resetWarnings(): void {
    warningTableHTMLElement.innerHTML = "";
}

function addWarning(warningText: string): void {
    var newWarning = document.createElement("tr");
    newWarning.innerHTML = `<td>${warningText}</td>`;
    warningTableHTMLElement.appendChild(newWarning);
}

// varování pro uživatele

function updateComponentList(): void {
    compTableHtmlElement.innerHTML = "<tr><th>Název</th><th>Cena</th><th>Spotřeba</th></tr>";
    for (let compElement of componentsInList) {
        // přidání html prvků
        var newElm = document.createElement("tr");
        console.log(compElement.componentLink);
        newElm.innerHTML = `<td>${compElement.name}</td>
                    <td>${compElement.price} USD</td>
                    <td>${compElement.power}W</td>`;
        const btnTd = document.createElement("td");
        const btn = document.createElement("button");
        btn.textContent = "Vybrat";
        btn.addEventListener("click", () => addOrReplaceComponent(compElement.componentLink));
        // zde je eventListener potřebný, s onClick by neměl přístup ke compElement!
        btnTd.appendChild(btn);
        newElm.appendChild(btnTd);
        compTableHtmlElement.appendChild(newElm);
    }
    console.log(componentsInList)

    // update ostatních věcí
    // PSU budget

    let totalPower = (currentCPU ? currentCPU.power : 0) +
                        (currentGPU ? currentGPU.power : 0) +
                        (currentMotherboard ? currentMotherboard.power : 0) +
                        (currentRAM ? currentRAM.power : 0) +
                        (currentCase ? currentCase.power : 0)

    let psuPower = currentPSU ? currentPSU.wattage : 0;
    currentPowerHTML.innerText = `${totalPower}W / ${psuPower}W`;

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

    // Warning Tabulka, první reset
    resetWarnings();

    // Config completed?

    if (currentCPU && currentGPU && currentMotherboard && currentRAM && currentCase && currentPSU) {
        // kompatibilita

        // MB s CPU
        if (currentCPU && currentMotherboard) {
            if (currentMotherboard.CPUcompatible(currentCPU) === false) {
                addWarning("Nekompatibilní CPU a základní deska.");
            }
        }

        // MB s RAM
        if (currentMotherboard && currentRAM) {
            if (currentMotherboard.RAMcompatible(currentRAM) === false) {
                addWarning("Nekompatibilní základní deska a RAM.");
            }
        }
        // MB s GPU
        if (currentMotherboard && currentGPU) {
            if (currentMotherboard.PCIecompatible(currentGPU) === false) {
                addWarning("Nekompatibilní základní deska a grafická karta.");
            }
        }

        // Case s MB
        if (currentCase && currentMotherboard) {
            if (!currentCase.fitsMB(currentMotherboard)) {
                addWarning("Zvolená skříň není kompatibilní se zvolenou základní deskou z důvodu velikosti.");
            }
        }

        // Power Budget
        if (currentPSU) {
            if (!currentPSU.checkPowerBudget(currentCPU, currentGPU, currentMotherboard, currentRAM, currentCase)) {
                addWarning("Zvolený zdroj nedostačuje pro zvolenou konfiguraci.");
            }
        }

        // Case fits GPU
        if (currentCase && currentGPU) {
            if (!currentCase.fitsGPU(currentGPU)) {
                addWarning("Zvolená skříň není kompatibilní se zvolenou grafickou kartou z důvodu velikosti.");
            }
        }

    } else {
        var warningText = "Neúplná konfigurace.";
        addWarning(warningText);
    }


}



function addComponentToList(component: component): void {
    componentsInList.push({name: component.model, price: component.price, power: component.power, componentLink: component});
}

// zobrazení komponent pro výběr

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

// vybírání typu komponent pro zobrazení






updateComponentList();