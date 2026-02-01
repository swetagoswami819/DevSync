import './ActivityCard.css'

function ActivityCard({title, desc}){

    return(
        <>
        <div className="activityCard">
            <title>{title}</title>
            <p>{desc}</p>
        </div>
        </>
    )

}
export default ActivityCard;