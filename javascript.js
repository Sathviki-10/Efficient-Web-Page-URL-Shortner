// CO2: Custom Linked List Implementation (ADT using linked list)

class Node {
    constructor(shortCode, longUrl) {
        this.shortCode = shortCode;
        this.longUrl = longUrl;
        this.next = null;
    }
}

class CustomLinkedList {
    constructor() {
        this.head = null;
    }

    insert(shortCode, longUrl) {
        const newNode = new Node(shortCode, longUrl);

        if (this.head === null) {
            this.head = newNode;
        } else {
            let temp = this.head;
            while (temp.next !== null) {
                temp = temp.next;
            }
            temp.next = newNode;
        }
    }

    display() {
        let temp = this.head;
        while (temp !== null) {
            console.log(temp.shortCode + " -> " + temp.longUrl);
            temp = temp.next;
        }
    }
}

// CO6: Main Application Class
class AdvancedURLShortener {

    constructor() {

        // CO4: Hash-based Data Structure (Map used similar to HashMap)
        this.map = new Map();

        // CO3: Stack (LIFO behavior)
        this.stack = [];

        // CO3: Queue (FIFO behavior)
        this.queue = [];

        // CO2: ArrayList equivalent (Dynamic array)
        this.list = [];

        // CO3: Deque (Double-ended queue)
        this.deque = [];

        // CO2: Custom Linked List
        this.customList = new CustomLinkedList();

        this.characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    }

    // CO1: Algorithm logic for generating random short code
    generateCode() {
        let code = "";
        for (let i = 0; i < 6; i++) {
            code += this.characters.charAt(Math.floor(Math.random() * this.characters.length));
        }
        return code;
    }

    // URL shortening logic
    shorten(longUrl) {

        const code = this.generateCode();

        // CO4: Fast lookup using hash-based structure
        this.map.set(code, longUrl);

        // CO3: Stack operation
        this.stack.push(code);

        // CO3: Queue operation
        this.queue.push(code);

        // CO2: Array list storage
        this.list.push(code);

        // CO3: Deque operation
        this.deque.unshift(code);

        // CO2: Insert into custom linked list
        this.customList.insert(code, longUrl);

        return "https://short.ly/" + code;
    }

    // Retrieve original URL
    retrieve(code) {

        // CO4: Hash table retrieval (O(1) lookup)
        return this.map.get(code);
    }

    // Display stored data structures
    displayAll() {

        console.log("\nHashMap:", this.map);
        console.log("Stack (LIFO):", this.stack);
        console.log("Queue (FIFO):", this.queue);
        console.log("ArrayList:", this.list);
        console.log("Deque:", this.deque);

        console.log("\nCustom Linked List:");
        this.customList.display();
    }
}

// CO5: Practical application of Data Structures
// Demo execution

const obj = new AdvancedURLShortener();

const short1 = obj.shorten("https://www.example.com/product1");
console.log("Short URL:", short1);

const short2 = obj.shorten("https://www.example.com/product2");
console.log("Short URL:", short2);

const code = short1.split("/").pop();
console.log("Retrieved URL:", obj.retrieve(code));

obj.displayAll();