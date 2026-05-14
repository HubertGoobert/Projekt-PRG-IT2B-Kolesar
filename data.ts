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
    fitsMB(motherboard: motherboard): boolean {
        if (motherboard) {
            return motherboard.size_cm <= this.length_cm && motherboard.size_cm <= this.height_cm; //vejde se?
        }
        return false; //pokud nemáme motherboard, false
    }
    fitsGPU(gpu: gpu): boolean {
        if (gpu) {
            return gpu.size_cm <= this.length_cm && gpu.size_cm <= this.height_cm; //vejde se?
        }
        return false; //pokud nemáme gpu, false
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

    CPUcompatible(cpu: cpu): boolean {
        if (cpu) {
            return cpu.socket === this.socket; //kompatibilní sockety?
        }
        return false; //pokud nemáme cpu, false
    }
    PCIecompatible(gpu: gpu): boolean {
        if (gpu) {
            return gpu.PCIe_type === this.PCIe_type; //kompatibilní PCIe?
        }
        return false; //pokud nemáme gpu, false
    }
    RAMcompatible(ram: ram): boolean {
        if (ram) {
            return ram.RAM_slot_type === this.RAM_slot_type && ram.amount <= this.RAM_slot_amount; //kompatibilní RAM a dost slotů?
        }
        return false; //pokud nemáme ram, false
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
    checkPowerBudget(cpu: cpu, gpu: gpu, motherboard: motherboard, ram: ram, pc_case: pc_case): boolean {
        var complPower = 0
        // podívame se jestli máme komponenty, a sečteme jejich spotřebu energie
        cpu ? complPower += cpu.power : 0;
        gpu ? complPower += gpu.power : 0;
        motherboard ? complPower += motherboard.power : 0;
        ram ? complPower += ram.power : 0;
        pc_case ? complPower += pc_case.power : 0; // třeba svítí
        return this.wattage >= complPower; //máme dost wattage pro sestavu?
    }
}

// komponenty 

var case1 = new pc_case("case", 0, "NZXT H510", "NZXT", 69.99, 210, 460);
var case2 = new pc_case("case", 0, "Corsair 4000D Airflow", "Corsair", 94.99, 230, 450);
var case3 = new pc_case("case", 0, "Fractal Design Meshify C", "Fractal Design", 89.99, 240, 440);

var motherboard1 = new motherboard("motherboard", 30, "ASUS ROG Strix B550-F", "ASUS", 199.99, 24.4, "PCIe 4.0", "AM4", "DDR4", 4);
var motherboard2 = new motherboard("motherboard", 30, "MSI MPG Z490 Gaming Edge", "MSI", 189.99, 30.5, "PCIe 3.0", "LGA1200", "DDR4", 4);
var motherboard3 = new motherboard("motherboard", 30, "ASUS TUF Gaming B550M-PLUS", "ASUS", 149.99, 24.4, "PCIe 4.0", "AM4", "DDR5", 4);

var cpu1 = new cpu("cpu", 65, "AMD Ryzen 5 5600X", "AMD", 299.99, 3.7, 4.6, "AM4", 6, true);
var cpu2 = new cpu("cpu", 125, "Intel Core i7-11700K", "Intel", 399.99, 3.6, 5.0, "LGA1200", 8, true);
var cpu3 = new cpu("cpu", 135, "AMD Ryzen 7 5800X", "AMD", 449.99, 3.8, 4.7, "AM4", 8, false);

var ram1 = new ram("ram", 65, "Corsair Vengeance LPX 16GB", "Corsair", 89.99, 3.2, "DDR4", 16, 2);
var ram2 = new ram("ram", 85, "Corsair Vengeance LPX 32GB", "Corsair", 169.99, 3.2, "DDR4", 32, 2);
var ram3 = new ram("ram", 125, "Corsair Vengeance LPX 64GB", "Corsair", 329.99, 3.2, "DDR5", 64, 2);

var gpu1 = new gpu("gpu", 150, "NVIDIA GeForce RTX 3060", "NVIDIA", 329.99, 1.32, 3584, 24.5, "PCIe 4.0", 12);
var gpu2 = new gpu("gpu", 200, "NVIDIA GeForce RTX 3070", "NVIDIA", 499.99, 1.5, 5888, 29.5, "PCIe 3.0", 8);
var gpu3 = new gpu("gpu", 250, "AMD Radeon RX 6700 XT", "AMD", 479.99, 2.3, 2560, 27.0, "PCIe 4.0", 12);

var psu1 = new psu("psu", 0, "Corsair RM750x", "Corsair", 129.99, 750, "Gold");
var psu2 = new psu("psu", 0, "Corsair RM550x", "Corsair", 109.99, 550, "Silver");
var psu3 = new psu("psu", 0, "Corsair RM450x", "Corsair", 69.99, 450, "Bronze");

// skupina komponentů pro snadné procházení v html
const pc_case_all = [case1, case2, case3];
const motherboard_all = [motherboard1, motherboard2, motherboard3];
const cpu_all = [cpu1, cpu2, cpu3];
const ram_all = [ram1, ram2, ram3];
const gpu_all = [gpu1, gpu2, gpu3];
const psu_all = [psu1, psu2, psu3];