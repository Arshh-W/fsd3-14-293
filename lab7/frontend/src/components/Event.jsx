const MyButton=()=>{
    const handleClick=()=>{
        alert("Button clicked!");
    }
    return (
        <button style={{ backgroundColor: 'blue', color: 'white' }} onClick={handleClick}>
            Click Me
        </button>
    );
    const Event = ({ event }) => {
        return (
          <div>
            <MyButton />
            <h2>{event.title}</h2>
            <p>{event.date}</p>
            <p>{event.location}</p>
          </div>
        );
      }
}