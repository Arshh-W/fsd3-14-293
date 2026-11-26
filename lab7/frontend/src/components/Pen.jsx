export default function Pen({pen}) {

    return (
        <article className="min-w-0 box-border rounded-md border border-[rgba(32,42,36,0.12)] bg-[#fffefa] p-[11px] shadow-[0_4px_12px_rgba(32,42,36,0.045)] transition duration-[180ms] ease-in-out hover:-translate-y-[3px] hover:shadow-[0_10px_24px_rgba(32,42,36,0.1)] sm:p-4">
            <div className="grid h-[190px] place-items-center overflow-hidden rounded bg-[#f6faf7]">
                <img className="h-full w-full object-contain" src={pen.picUrl} alt={`${pen.company} pen`} />
            </div>
            <h3 className="mb-1.5 mt-4 font-[Georgia,'Times_New_Roman',serif] text-lg font-semibold leading-[1.3] text-[#202a24]">{pen.company}</h3>
            <p className="m-0 text-base font-bold text-[#315b45]">Rs. {pen.price}</p>
        </article>
    )
}