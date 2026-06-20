enum OrderStatus {
    PENDING = "pending",
    PAID = "paid",
    SHIPPED = "shipped",
    CANCELLED = "cancelled"
}

class Order {
    private status: OrderStatus;

    constructor() {
        this.status = OrderStatus.PENDING;
    }

    getStatus(): OrderStatus {
        return this.status;
    }

    setStatus(status: OrderStatus) {
        this.status = status;
    }
}

const order: Order = new Order();
order.setStatus("sembarang"); // error karena harus diambil dari enum
console.log(order.getStatus());
