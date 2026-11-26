const products=[
    {title:"Apple",id:1, isFruit:true},
    {title:"Carrot",id:2, isFruit:false
    },
    {title:"Banana",id:3, isFruit:true},
    {title:"Broccoli",id:4, isFruit:false},
];

const ListItem= products.map((item)=>{
    return(
    <li className="flex min-w-0 items-center gap-2.5 rounded-[5px] border border-[#d9ded7] p-3 text-sm text-[#202a24]" key={item.id}>
      <span className={`h-[9px] w-[9px] flex-none rounded-full ${item.isFruit ? "bg-[#71954e]" : "bg-[#c66b4b]"}`} aria-hidden="true" />
      <span>{item.title}</span>
      <span className="ml-auto text-[11px] uppercase text-[#69736c]">{item.isFruit ? "Fruit" : "Vegetable"}</span>
        </li>
    );
});

const Fruit = () => {
  return (
    <div className="rounded-md bg-[#fffefa] p-4">
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,190px),1fr))] gap-[10px] p-0">
        {ListItem}
      </ul>
    </div>
  );
};

export default Fruit;