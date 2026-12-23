const phones = [
  {
    id: 1,
    brand: "Apple",
    model: "iPhone 15",
    price: 35000,
    memory: 128,
    color: "Black",
    isAvailable: true,
    stock: 12,
  },
  {
    id: 2,
    brand: "Samsung",
    model: "Galaxy S24",
    price: 32000,
    memory: 256,
    color: "Gray",
    isAvailable: true,
    stock: 8,
  },
  {
    id: 3,
    brand: "Xiaomi",
    model: "Redmi Note 13",
    price: 9000,
    memory: 128,
    color: "Blue",
    isAvailable: false,
    stock: 0,
  },
  {
    id: 4,
    brand: "Google",
    model: "Pixel 8",
    price: 28000,
    memory: 128,
    color: "White",
    isAvailable: true,
    stock: 5,
  },
  {
    id: 5,
    brand: "Apple",
    model: "iPhone 14",
    price: 27000,
    memory: 256,
    color: "Purple",
    isAvailable: true,
    stock: 15,
  },
  {
    id: 6,
    brand: "Samsung",
    model: "Galaxy A55",
    price: 16000,
    memory: 128,
    color: "Black",
    isAvailable: false,
    stock: 0,
  },
  {
    id: 7,
    brand: "Xiaomi",
    model: "Redmi Note 12",
    price: 7500,
    memory: 128,
    color: "Green",
    isAvailable: true,
    stock: 20,
  },
  {
    id: 8,
    brand: "OnePlus",
    model: "OnePlus 12",
    price: 30000,
    memory: 256,
    color: "Silver",
    isAvailable: true,
    stock: 4,
  },
  {
    id: 9,
    brand: "Motorola",
    model: "Edge 40",
    price: 14000,
    memory: 256,
    color: "Blue",
    isAvailable: false,
    stock: 0,
  },
  {
    id: 10,
    brand: "Apple",
    model: "iPhone 13",
    price: 22000,
    memory: 128,
    color: "Red",
    isAvailable: true,
    stock: 10,
  },
];
import {container, list, item, title, text} from "./PhoneList.module.css";
function PhoneList(){
    return(
        <div className={container}>
        <ul className={list}>{phones.map(phone=>{
            return(
                <li className={item} key={phone.id}>
                <h2 className={title}>{phone.brand}</h2>
                <p className={text}>{phone.model}</p>
                <p className={text}>Price: ${phone.price}</p>
                <p className={text}>Memory: {phone.memory} GB</p>
                <p className={text}>Color: {phone.color}</p>
                <p className={text}>Available: {phone.isAvailable ? "Yes" : "No"}</p>
                <p className={text}>Stock: {phone.stock}</p>
                </li>
            )
        })}</ul></div>
    )
}
export default PhoneList