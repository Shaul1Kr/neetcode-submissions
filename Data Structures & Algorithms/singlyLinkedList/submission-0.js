class Node {
    constructor(val) {
        this.next = null
        this.val = val
    }
}

class LinkedList {
    constructor() {
        this.head = null
    }


    /**
     * @param {number} index
     * @return {number}
     */
    get(index) {
        let curr = this.head;
        let i = 0;
        while(curr){
            if(i === index) return curr.val;
            curr = curr.next;
            i++
        }
        return -1
    }

    /**
     * @param {number} val
     * @return {void}
     */
    insertHead(val) {
        const newNode = new Node(val);
        newNode.next = this.head;
        this.head = newNode;

    }

    /**
     * @param {number} val
     * @return {void}
     */
    insertTail(val) {
        let curr = this.head;
        const newNode = new Node(val);
        if(this.head === null)
            {this.head = newNode
            return}
        while(curr.next !== null){
            curr = curr.next;
        }
        curr.next = newNode
    }

    /**
     * @param {number} index
     * @return {boolean}
     */
    remove(index) {
        let curr = this.head;
        let i = 0
        if(curr === null) return false
        if(index === 0) {this.head = curr.next 
        return true}
        while (curr) {
            if(curr.next === null) return false
            if(i === index - 1) {
            curr.next = curr.next.next
            return true
            }
            curr = curr.next;
            i++
        }
        return false
    }

    /**
     * @return {number[]}
     */
    getValues() {
        const array = new Array(0);
        let curr = this.head;
        while(curr) {
            array.push(curr.val);
            curr = curr.next
        }
        return array
    }
}
