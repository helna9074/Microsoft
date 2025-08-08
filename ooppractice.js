class student{
 constructor(name,Roll,Mark){
    this.name=name;
    this.roll=Roll;
    this.mark=Mark;
 }
 displayInfo(){
    console.log(`Name:${this.name},roll:${this.roll},mark:${this.mark}`)
 }
 isPassed(){
    return this.mark>=40;
 }
}
const obj=new student("iqra",101,15)
obj.displayInfo();
console.log(obj.isPassed());
class BankAccount{
    constructor(accountHolder,balance){
          this.accountHolder=accountHolder;
          this.balance=balance;
    }
    deposit(amount){
         return this.balance+=amount;
    }
    withdraw(amount){
          return this.balance-=amount
    }
    checkBalance(){
        return this.balance
    }
}
const f=new BankAccount("iqra",100)
console.log(f.checkBalance())
console.log(f.deposit(300))
console.log(f.withdraw(200))
console.log(f.checkBalance())
class vehicle{
     constructor(brand){
        this.brand=brand;
     }
     start(){
        console.log("vehicle started")
     }

} 
class car extends vehicle{
    constructor(brand,model){
        super(brand)
        this.model=model
    }

    drive(){
       
        console.log("driving"+this.brand+""+this.model)
    }
    start(){
        console.log("started")
    }

}
const s=new car('Honda',"city")
s.drive();
s.start();
class Rectangle{
    constructor(width,height){
        this._w=width;
        this._h=height;
    }
    get w(){
        return this._w
    }
    get h(){
        return this._h
    }
    set w(width1,){
         if(width1>0){
         this._w=width1; 
          
         } else{
            throw new Error("not")
         }
        }
 set h(height1){
         if(height1>0){
          this._h=height1; 
          
         }
         else{
            throw new Error("not")
         }
    }

}
const t=new Rectangle(100,50)
console.log(t.w)
t.w=10;
console.log(t.w)
try{
    t.h=-2;
}catch(e){
    console.log(e.message)
}

t.h=60;
console.log(t.h)
class BankAccount2{
    constructor(ownerName,balance){
        this._ownerName=ownerName;
        this._balance=balance;
    }
    get balance(){
             return this._balance
    }
    set balance(balance2){
        if(balance2>0){
            this._balance=balance2;
        }
       
    } 
    deposit(amount){
            if(amount>0){
                this._balance+=amount;
                console.log(this._balance)
               
            }else{
                throw new Error("negative number not allowed")
            }
        }
        withdraw(amount){
            if(amount>0&&amount<this._balance){
                this._balance-=amount;
                  console.log(this._balance)
                 
            }else{
                throw Error("there is no sufficient balance")
            }
        }
}
const p1= new BankAccount2("iqra",500)
console.log(p1.balance)
// p.balance=1000;
// console.log(p.balance)
// p.deposit(500)
// p.withdraw(500)
// try{
//     p.withdraw(1500)
// }catch(e){
//      console.log(e.message)
// }
class savings extends BankAccount2{
    constructor(ownership,balance,interestRate){
        super(ownership,balance)
        this._interestrate=interestRate;
    }
    addInterst(){
        const interest=this._balance*this._interestrate/100
        this._balance+=interest;
    console.log(`interest added:${interest},new balnce:${this._balance}`);
}
}
const p=new savings("iqra",1000,3)
p.balance;
p.balance=1500;
console.log(p.balance)
p.addInterst()
