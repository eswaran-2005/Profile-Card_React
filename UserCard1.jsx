const UserData = [
    {
        name: "Eswaran",
        city: "New York",
        description: "Frontend Developer",
        skills: ["frontend Developer", "HTML", "CSS", "JavaScript", "React", "Node"],
        online: true,
        profile: "images1.jpeg"
    },

    {
        name: "NaveenKumar",
        city: "California",
        description: "Full Stack Web developer",
        skills: ["Vlogging", "Web Developer", "HTML", "CSS", "JavaScript", "React", "Angular"],
        online: true,
        profile: "image2.jpeg"
    },

    {
        name: "Abinaya",
        city: "San Franciso",
        description: "Senior Software Developer",
        skills: ["C", "C++", "Java Prrogramming", "Python", "C#.Not", "MySQL", "MangoDB"],
        online: false,
        profile: "image3.jpeg"
    }
]

function User(props) {
    return (
        <div className="card-container">
            <span className={props.online ? "pro online" : "pro offline"}>{props.online ? "ONLINE" : "OFFLINE"}</span>
            <br></br>
            <img src={props.profile} className="img" alt="user" height={150} width={150}></img>
            <h1>{props.name}</h1>
            <h3>{props.city}</h3>
            <p>{props.description}</p>
            <div className="buttons">
                <button className="primary">Message</button>
                <button className="primaryoutline">Following</button>
            </div>

            <div className="skills">
                <h6>Skills</h6>
                <ul>
                    {props.skills.map((skills, index) => (
                        <li key={index}>{skills}</li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
const UserCard1 = () => {
    return (
        <>
        {
            UserData.map((user,index)=>(
              <User key={index} name={user.name}
              city={user.city}
              description={user.description}
              online={user.online}
               profile={user.profile}
               skills={user.skills}/>  
            ))
        }
        </>

    )
}

export default UserCard1
// {User name="Eswaran" city="New York" description="Frontend Developer" skills={["frontend Developer", "HTML", "CSS", "JavaScript", "React", "Node"]} online={false} profile="image2.jpeg" profile="images1.jpeg"/>}