
// function withdrawlMoney(amount){
//   if(amount<0){
//     throw new Error("there is no enough balance")
//   }
//   return true;
// }
// try{
//   withdrawlMoney(1200)
//   console.log('you can withdrawl')
// }
// catch(err){
//   console.log(err.message)

// }finally{
//   console.log("want to check your balance")
// }
class LowBalnceError extends Error{
     constructor(message){
      super(message)
      this.name="balance review error"
     }

}
function makePurchase(price){
  if(price<500){
   throw new Error("there is no sufficeint balance")
    
  }
  console.log("your withdrew is successed")
 
   
}try{
  makePurchase(700);
}catch(error){
     console.log(error)
}