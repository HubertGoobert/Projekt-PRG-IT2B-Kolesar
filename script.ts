class component {
    public type: string;
    public power: number;
    public model: string;
    public manufacturer: string;
    public price: number;

    constructor(type: string, power: number, model: string, manufacturer: string, price: number) {
        this.type = type;
        this.power = power;
        this.model = model;
        this.manufacturer = manufacturer;
        this.price = price;
    }
}

class pc_case extends component {
    public length_cm: number;
    public height_cm: number;

    constructor(type: string, power: number, model: string, manufacturer: string, price: number, length_cm: number, height_cm: number) {
        super(type, power, model, manufacturer, price);
        this.length_cm = length_cm;
        this.height_cm = height_cm;
    }
}

class motherboard extends component {
    public size_cm: number;
    public PCIe_type: string;
    public socket: string;
    public RAM_slot_type: string;
    public RAM_slot_amount: number;

    constructor(type: string, power: number, model: string, manufacturer: string, price: number, size_cm: number, PCIe_type: string, socket: string, RAM_slot_type: string, RAM_slot_amount: number) {
        super(type, power, model, manufacturer, price);
        this.size_cm = size_cm;
        this.PCIe_type = PCIe_type;
        this.socket = socket;
        this.RAM_slot_type = RAM_slot_type;
        this.RAM_slot_amount = RAM_slot_amount;
    }
}

class cpu extends component {
    public frequency_GHz: number;
    public frequency_GHzMax: number;
    public socket: string;
    public cores: number;
    public integrated_graphics: boolean;

    constructor(type: string, power: number, model: string, manufacturer: string, price: number, frequency_GHz: number, frequency_GHzMax: number, socket: string, cores: number, integrated_graphics: boolean) {
        super(type, power, model, manufacturer, price);
        this.frequency_GHz = frequency_GHz;
        this.frequency_GHzMax = frequency_GHzMax;
        this.socket = socket;
        this.cores = cores;
        this.integrated_graphics = integrated_graphics;
    }
}

class ram extends component {
    public frequency_GHz: number;
    public RAM_slot_type: string;
    public ramInGB: number;
    public amount: number;

    constructor(type: string, power: number, model: string, manufacturer: string, price: number, frequency_GHz: number, RAM_slot_type: string, ramInGB: number, amount: number) {
        super(type, power, model, manufacturer, price);
        this.frequency_GHz = frequency_GHz;
        this.RAM_slot_type = RAM_slot_type;
        this.ramInGB = ramInGB;
        this.amount = amount;
    }
}

class gpu extends component {
    public frequency_GHz: number;
    public cores: number;
    public size_cm: number;
    public PCIe_type: string;
    public VRAM_GB: number;

    constructor(type: string, power: number, model: string, manufacturer: string, price: number, frequency_GHz: number, cores: number, size_cm: number, PCIe_type: string, VRAM_GB: number) {
        super(type, power, model, manufacturer, price);
        this.frequency_GHz = frequency_GHz;
        this.cores = cores;
        this.size_cm = size_cm;
        this.PCIe_type = PCIe_type;
        this.VRAM_GB = VRAM_GB;
    }
}

class psu extends component {
    public wattage: number;
    public tier: string;

    constructor(type: string, power: number, model: string, manufacturer: string, price: number, wattage: number, tier: string) {
        super(type, power, model, manufacturer, price);
        this.wattage = wattage;
        this.tier = tier;
    }
}


//test

var currentCase
var currentMotherboard
var currentCPU
var currentRAM
var currentGPU
var currentPSU





var case1 = new pc_case("case", 0, "NZXT H510", "NZXT", 69.99, 210, 460);
console.log(case1);

var motherboard1 = new motherboard("motherboard", 0, "ASUS ROG Strix B550-F", "ASUS", 199.99, 24.4, "PCIe 4.0", "AM4", "DDR4", 4);
console.log(motherboard1);

var cpu1 = new cpu("cpu", 65, "AMD Ryzen 5 5600X", "AMD", 299.99, 3.7, 4.6, "AM4", 6, true);
console.log(cpu1);

var ram1 = new ram("ram", 0, "Corsair Vengeance LPX 16GB", "Corsair", 89.99, 3.2, "DDR4", 16, 2);
console.log(ram1);

var gpu1 = new gpu("gpu", 150, "NVIDIA GeForce RTX 3060", "NVIDIA", 329.99, 1.32, 3584, 24.5, "PCIe 4.0", 12);
console.log(gpu1);

var psu1 = new psu("psu", 0, "Corsair RM750x", "Corsair", 129.99, 750, "Gold");
console.log(psu1); 

currentCase = case1;

console.log(currentCase);