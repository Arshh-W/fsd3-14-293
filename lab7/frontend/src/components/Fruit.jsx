const products=[
    {title:"Apple",id:1, isFruit:true},
    {title:"Carrot",id:2, isFruit:false
    },
    {title:"Banana",id:3, isFruit:true},
    {title:"Broccoli",id:4, isFruit:false},
];

const ListItem= products.map((item)=>{
    return(
    <li className={item.isFruit ? "fruit-item is-fruit" : "fruit-item is-vegetable"} key={item.id}>
      <span className="fruit-dot" aria-hidden="true" />
      <span>{item.title}</span>
      <span className="fruit-kind">{item.isFruit ? "Fruit" : "Vegetable"}</span>
        </li>
    );
});

const Fruit = () => {
  return (
    <div className="fruit-list-wrap">
      <ul className="fruit-list">
        {ListItem}
      </ul>
    </div>
  );
};

export default Fruit;