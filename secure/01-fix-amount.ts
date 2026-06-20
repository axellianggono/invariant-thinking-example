class Order {
    private amount: number;

    constructor(amount: number) {
        if (amount <= 0) {
            throw new Error(
                "Amount harus lebih besar dari 0"
            );
        }

        this.amount = amount;
    }

    getAmount(): number {
        return this.amount;
    }
}

const invalidAmount: Order = new Order(-100); // akan menghasilkan error
console.log(invalidAmount);