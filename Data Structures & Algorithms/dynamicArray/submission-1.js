class DynamicArray {
    /**
     * @constructor
     * @param {number} capacity
     */
    constructor(capacity) {
        this.capacity = capacity;
        this.size = 0;
        this.data = new Array(capacity);
    }

    /**
     * @param {number} i
     * @returns {number}
     */
    get(i) {
        return this.data[i]
    }

    /**
     * @param {number} i
     * @param {number} n
     * @returns {void}
     */
    set(i, n) {
        this.data[i] = n
        return
    }

    /**
     * @param {number} n
     * @returns {void}
     */
    pushback(n) {
        if(this.size === this.capacity)
            this.resize()
        this.data[this.size] = n 
        this.size++ 
        return
    }

    /**
     * @returns {number}
     */
    popback() {
        const a = this.data[this.size - 1]
        this.size--
        return a
    }

    /**
     * @returns {void}
     */
    resize() {
        this.capacity *= 2
        const newData = new Array(this.capacity)
        for(let i = 0; i<this.size; i++){
            newData[i] = this.data[i]
        }
        this.data = newData
        return
    }

    /**
     * @returns {number}
     */
    getSize() {
        return this.size
    }

    /**
     * @returns {number}
     */
    getCapacity() {
        return this.capacity
    }
}
