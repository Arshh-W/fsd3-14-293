export default function Pen({pen}) {

    return (
        <article className="pen">
            <div className="pen-image">
                <img src={pen.picUrl} alt={`${pen.company} pen`} />
            </div>
            <h3>{pen.company}</h3>
            <p className="pen-price">Rs. {pen.price}</p>
        </article>
    )
}