class LinkedList{
    //class for linkedList containing the list 
    constructor(){
      this.head = null
    }
    append(value){
        const newNode = new Node(value)
        if (this.head === null){
            this.head = newNode;
            return
        }
        else{
            let current = this.head;
            while (current.nextNode !== null){
                current = current.nextNode
            }
            current.nextNode = newNode
        }
    }

    prepend(value){
        //code to add value to the 
        const newNode = new Node(value)
        newNode.nextNode = this.head;
        this.head = newNode


    }

    size(head){
        //finds the number of nodes in the linked list//
        let count = 0;
        let current = head;
        while(current !== null){
            count++
            current = current.nextNode
        }
    return count
    }
    pickHead(){
        //value of the first node//
        if (this.head === null) {
            return undefined 
        }
        else {
            return this.head;
        }
    }

    tail(){
        //get value of the final node 
        if (this.head===null){
            return undefined
        }
        let currentNode = this.head;
        while (currentNode.nextNode !== null){
            currentNode = currentNode.nextNode
        }
        return currentNode
                  
        }

    at(index){
        //check value of specific nodes//
        if (this.head == null){
            return undefined
        }
        else{
            let currentNode = this.head
        let count = 0
        while(currentNode !== null){
            if (count == index){
                return currentNode.value
            }
                currentNode = currentNode.nextNode
                count ++
                
            }
            
        }
        return null;

        };
        
        
    
pop(){
    //remove head node and return it value//
    if (this.head == null){
        return null
    }
    else{
        let headNode = this.head
        let valueheadNode = headNode.value
        this.head = headNode.nextNode
        return valueheadNode

    }
    

}

        
 contains(value)   {
    //checks for the value in the linked list//
    if (this.head === null){
        return null
    }
    else{
        let currenthead = this.head
        

        while(currenthead !== null){
            if (currenthead.value === value){
                return true
            }
            currenthead = currenthead.nextNode
            
            
        }
        return false
    }

 }

 findIndex(value){
    //check for value in the list else returns -1//
    if (this.head === null){
        return -1
    }
    else{
        let currenthead = this.head
        let count = 0
        while (currenthead !== null){
            if (currenthead.value === value){
                return count
               
            }
           count++
            currenthead = currenthead.nextNode        }
    }
    return -1
 }

 tostring(){
    //print linkedlist objects in console//
    if (this.head === null){
        console.log("null")
    }
    else{
        let current = this.head
        let takeHome = ``
        while(current !== null){
            let result = `(${current.value}) ->`
            takeHome = takeHome + result
            current = current.nextNode
        }
        takeHome = takeHome + null
    console.log(takeHome)

    }
 }
}

class Node {
    //a class for the nodes containing value and nextnode 
    constructor(value = null, nextNode = null){

        this.value = value;
        this.nextNode = nextNode
    }

    
}


const list = new LinkedList();

list.append(10)
list.append(20)
list.append(30)
list.append(40)

list.tostring()