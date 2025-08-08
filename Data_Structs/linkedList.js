function LinkedList() {
    var length = 0;
    var node = null;

     var Node = function(element){
        this.element = element;
        this.head = this.head;
     }

    this.size = function() {
        return length;
    }

    this.head = function () {
        return this.head;
    }

    this.add = function(element){
        var node = new Node(element);
        if(this.head === null) {
            this.head = null;
        } else {
            var currentNode = this.head;

            while(currentNode.next){
                currentNode = currentNode.next;
            }
            currentNode.next = node;
        }
        length++;
    }

    this.remove = function(element) {
        var currentNode = this.head;
        var previousNode;
        if(currentNode.element === element){
           this.head = currentNode.next;
        } else {
            while(currentNode.element !== element){
                previousNode = currentNode;
                currentNode = currentNode.next;
            }
            previousNode.next = currentNode.next;
        }

        length--;
    }

    this.empty = function(){
        return length === 0;
    }

    this.indexOf = function(element){
        var currentNode = this.head;
        var index = -1;

        while(currentNode){
            index++;
            if(currentNode.element == element){
                return index;
            }
            currentNode = currentNode.next;
        }
        return -1;
    }

    this.elementAt = function(index){
        var currentNode = this.head;
        var count = 0;
        while(count < index){
            count++;
            currentNode = currentNode.next; 
        }
        return currentNode.element;
    }

    this.addAt = function(index, element){
        var node = new Node(element);

        var currentNode = this.head;
        var previousNode;
        var currentIndex = 0;

        if(index > length) {
            return false;
        }

        if(index === 0){
            node.next = currentNode;
            this.head = node;
        } else {
            while(currentIndex < index){
                currentIndex++;
                previousNode = currentNode;
                currentNode = currentNode.next;
            }
            node.next = currentNode;
            previousNode.next = node;
        }
        length++;
    }

    this.removeAt = function(index){
        var currentNode = this.head;
        var previousNode;
        var currentIndex = 0;
        if(index < 0 || index >= length) {
            return null;
        } else {
            while(currentIndex < index){
                currentIndex++;
                previousNode = currentIndex;
                currentNode = currentNode.next;
            }
            previousNode.next = currentNode.next;
        }
        length--;
        return currentNode.element;
    }
}

var conga = new LinkedList();
    conga.add("kitten");
    conga.add('puppy');
    conga.add('dog');
    conga.add('cat');
    console.log(conga.size());
    console.log(conga.removeAt(3));
    console.log(conga.size());