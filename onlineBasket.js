import Basket from 'D:/ProgWeb/basket.js';

class onlineBasket extends Basket{
	#ExpressDeliv

	constructor(items=[], owner='guest', isPaid=false, ExpressDeliv=false){
		super(items, owner, isPaid);
		this.#ExpressDeliv = ExpressDeliv;
	}

	get ExpressDeliv(){
		return this.#ExpressDeliv;
	}

	set ExpressDeliv(value){
		if(typeof value === 'boolean') this.#ExpressDeliv=value;
	}

	show(){
		super.show();
		console.log('Is It Express Delivery: ${this.#ExpressDeliv}');	
	}

	delete(){
		super.delete();
		this.ExpressDeliv = null;
	}

	copy(){
		return this;
	}

	static clone(originalBasket){
		return new onlineBasket([...originalBasket.items], originalBasket.owner, originalBasket.isPaid, originalBasket.ExpressDeliv);
	}
}

export default onlineBasket;