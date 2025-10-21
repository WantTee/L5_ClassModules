class Basket {
	#item
	#owner
	#isPaid

	constructor(items=[], owner='guest', isPaid=false){
		this.#items = items;
		this.#owner = owner;
		this/#isPaid = isPaid;
	}

	get items(){
		return this.#items;
	}

	get owner(){
		return this.#owner;
	}

	get isPaid(){
		return this.#isPaid;
	}

	set items(value){
		if(Array.IsArray(value)) this.#items = value;
	}

	set owner(value){
		if(typeof value === 'string') this.#owner = value;
	}

	set isPaid(value){
		if(typeof value === 'boolean') this.#isPaid = value;
	}

	#makeItPaid(){
		this.#isPaid = true;
	}

	show(){
		console.log('Owner: ${this.#owner} Items: ${JSON.stringify(this.#items)}, Paid: ${this.#isPaid}');
	}

	delete(){
		this.items=null;
		this.owner=null;
		this.isPaid=null;
	}

	copy(){
		return this;
	}
	static clone(originalBasket){
		return new Basket([...originalBasket.items], originalBasket.owner, originalBasket.isPaid);
	}
}

export default Basket;