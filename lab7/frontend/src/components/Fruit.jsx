const products=[
    {title:"Apple",id:1, isFruit:true},
    {title:"Carrot",id:2, isFruit:false
    },
    {title:"Banana",id:3, isFruit:true},
    {title:"Broccoli",id:4, isFruit:false},
];

const ListItem= products.map((item)=>{
    return(
        <li key={item.id}>
            {item.title} {item.isFruit ? "is a fruit" : "is not a fruit"}
        </li>
    );
});

const Fruit = () => {
  return (
    <div>
      <h1>Fruit</h1>
      <ul>
        {ListItem}
      </ul>
    </div>
  );
};

export default Fruit;