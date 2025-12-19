import { NavLink } from "react-router-dom"
import "../style/Part2.css"

function Part2() {
  return (
    <div className="part2-container">
      <div className="parts-nav">
        <NavLink to="/" end>Part 1</NavLink>
        <NavLink to="/part2" className="active">Part 2</NavLink>
        <NavLink to="/part3">Part 3</NavLink>
        <NavLink to="/part4">Part 4</NavLink>
        <NavLink to="/part5">Part 5</NavLink>
      </div>

      <div className="content-wrapper">
        <div className="content-left">
          <h3>Read the texts 1–8 and the statements A–J. Decide which text matches the situation described in the statements. Each statement can be used only ONCE. There are TWO extra statements which you do not need to use.</h3>
          <p><strong>Statements:</strong></p>
          <p>
            A.  You have a passion for digital creativity and enjoy working on visual projects. <br />
            B.  This group is for those who wish to practice a new language with other learners. <br />
            C.  This club is perfect if you enjoy reading mystery books and want to create your own. <br />
            D.  This club focuses on helping stray animals find homes in your area. <br />
            E.  You want to improve your physical health while making friends. <br />
            F.  You would like to volunteer your time to help elderly residents in your community. <br />
            G.  You are interested in activities that protect nature and promote environmental health. <br />
            H.  This club offers classes for people who want to learn different types of dances. <br />
            I.  This group is for those who love discussing novels and sharing their reading experiences. <br />
            J.  You are keen on organizing outdoor sports competitions for children.
          </p>
        </div>

        <div className="content-right">
          <p>
            <strong>Texts</strong> <br />
            <br /> 1. <strong>Story Lovers Club</strong> <br />
            If you're a fan of books and enjoy discussing your favorite stories, the Story Lovers Club is perfect for you. Whether you like mysteries, romances, or fantasy, you’ll find like-minded readers to share your thoughts and recommendations. <br /> 7. <input type="text" />

            <br />
            <br /> 2. <strong> Fit & Fun Group </strong> <br />                                                                                           Looking to stay active while making new friends? The Fit & Fun Group organizes regular fitness events, including jogging in the park, yoga classes, and weekend hiking trips. It’s a great way to stay healthy while enjoying the company of others. <br /> 8. <input type="text" />

        <br /> 
        <br /> 3. <strong> Mystery Novel Collective</strong> <br />
            For those who love a good mystery, the Mystery Novel Collective is the club to join. Here, you'll discuss the latest mystery novels, solve book-based riddles, and even get a chance to write your own short mysteries. <br /> 9. <input type="text" />

            <br /> 
            <br /> 4. <strong>Green Action Group</strong> <br />
            Want to make your neighborhood a cleaner and greener place? The Green Action Group is committed to environmental projects like community gardening, park clean-ups, and recycling drives. Join if you care about the environment! <br /> 10. <input type="text" />

            <br />
            <br /> 5. <strong>Creating Spark - Digital Art Group</strong> <br />
            If you’re into digital art and design, Creating Spark offers a space to explore your creativity. From graphic design to digital painting, you’ll meet other digital art enthusiasts and work on collaborative projects. <br /> 11. <input type="text" />

            <br />
            <br /> 6. <strong>Dance Lovers Club</strong> <br />
            Do you love dancing and want to join a local club? The Dance Lovers Club hosts weekly dance classes in various styles, including salsa, ballroom, and hip-hop. It’s a fun way to get moving and socialize. <br /> 12. <input type="text" />

           <br />
           <br /> 7.  <strong>Helping Hands</strong> <br />
            If you have a heart for helping others, Helping Hands might be for you. This group focuses on assisting elderly people in the community with everyday tasks, like grocery shopping and household chores. Your support can make a big difference. <br /> 13. <input type="text" />

           <br />
           <br /> 8.  <strong>Language Learners Group</strong> <br />
            Want to learn a new language for your future travels? The Language Learners Group is the ideal choice. Practice speaking a new language with other learners, and prepare for your next trip abroad! <br /> 14. <input type="text" />
          </p>
        </div>
      </div>
    </div>
  )
}

export default Part2
