const readline = require("readline");

// Node for Linked List
class Node {
    constructor(shortCode, longUrl) {
        this.shortCode = shortCode;
        this.longUrl = longUrl;
        this.next = null;
    }
}

// Custom Linked List
class CustomLinkedList {
    constructor() {
        this.head = null;
    }

    insert(shortCode, longUrl) {
        const newNode = new Node(shortCode, longUrl);

        if (!this.head) {
            this.head = newNode;
            return;
        }

        let temp = this.head;
        while (temp.next) {
            temp = temp.next;
        }

        temp.next = newNode;
    }

    display() {
        let temp = this.head;

        while (temp) {
            console.log(temp.shortCode + " -> " + temp.longUrl);
            temp = temp.next;
        }
    }
}

// Main URL Shortener Class
class AdvancedURLShortener {

    constructor() {

        this.map = new Map();
        this.stack = [];
        this.queue = [];
        this.list = [];
        this.deque = [];
        this.customList = new CustomLinkedList();

        this.characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    }

    generateCode() {
        let code = "";

        for (let i = 0; i < 6; i++) {
            code += this.characters.charAt(Math.floor(Math.random() * this.characters.length));
        }

        return code;
    }

    shorten(longUrl) {

        const code = this.generateCode();

        this.map.set(code, longUrl);
        this.stack.push(code);
        this.queue.push(code);
        this.list.push(code);
        this.deque.unshift(code);

        this.customList.insert(code, longUrl);

        return code;
    }

    retrieve(code) {
        return this.map.get(code);
    }

    displayAll() {

        console.log("\nStored Data Structures\n");

        console.log("HashMap:", this.map);
        console.log("Stack:", this.stack);
        console.log("Queue:", this.queue);
        console.log("ArrayList:", this.list);
        console.log("Deque:", this.deque);

        console.log("\nCustom Linked List:");
        this.customList.display();
    }
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const obj = new AdvancedURLShortener();

function menu() {

    console.log("\n====== URL SHORTENER SYSTEM ======");
    console.log("1. Shorten URL");
    console.log("2. Retrieve Original URL");
    console.log("3. Show Stored Data");
    console.log("4. Exit");

    rl.question("\nEnter your choice: ", function(choice) {

        switch(choice) {

            case "1":

                rl.question("\nEnter the Long URL: ", function(url){

                    const code = obj.shorten(url);

                    console.log("\nShort URL Created:");
                    console.log("https://short.ly/" + code);

                    menu();
                });

                break;

            case "2":

                rl.question("\nEnter the Short Code: ", function(code){

                    const url = obj.retrieve(code);

                    if(url)
                        console.log("Original URL:", url);
                    else
                        console.log("URL Not Found");

                    menu();
                });

                break;

            case "3":

                obj.displayAll();
                menu();

                break;

            case "4":

                console.log("\nProgram Exited");
                rl.close();
                break;

            default:

                console.log("Invalid Choice");
                menu();
        }
    });
}

menu();