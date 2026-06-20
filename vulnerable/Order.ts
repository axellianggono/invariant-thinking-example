class Order {
    orderId: string;
    customerName: string;
    amount: number;
    status: string;

    constructor(orderId: string, customerName: string, amount: number) {
        this.orderId = orderId;
        this.customerName = customerName;
        this.amount = amount;
        this.status = "pending";
    }
}

// valid state
const newOrder: Order = new Order("A1", "Axel", 100);

// invalid state
const invalidOrderAmount: Order = new Order("A2", "Axel", -100);
const invalidOrderStatus: Order = new Order("A2", "Axel", -100);
invalidOrderStatus.status = "invalid status";

console.log(newOrder);
console.log(invalidOrderAmount);
console.log(invalidOrderStatus);