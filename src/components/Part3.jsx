import { NavLink } from "react-router-dom"
import "../style/Part3.css"

function Part3() {
  return (
    <div className="part3-container">
      {/* NAV */}
      <div className="parts-nav">
        <NavLink to="/" end>Part 1</NavLink>
        <NavLink to="/part2">Part 2</NavLink>
        <NavLink to="/part3" className="active">Part 3</NavLink>
        <NavLink to="/part4">Part 4</NavLink>
        <NavLink to="/part5">Part 5</NavLink>
      </div>

      {/* CONTENT */}
      <div className="content-wrapper">
        {/* LEFT */}
        <div className="content-left">
          <h3>
            Read the text and choose the correct heading for each paragraph.
            There are more headings than paragraphs.
          </h3>

          <div className="headings-box">
            <p><strong>Headings</strong></p>
            <ul>
              <li>
                A.  Expenses
              </li>
              <li>
                B.  Ways of behavior
              </li>
              <li>
                C.  Nightlife
              </li>
              <li>
                D.  Favorite food
              </li>
              <li>
                E.  Place to stay in
              </li>
              <li>
                F.  Eating out
              </li>
              <li>
                G.  National languages
              </li>
              <li>
                H.  Great outdoors
              </li>
            </ul>

            <div className="answers">
              <p>Paragraph 15 <input type="text" /></p>
              <p>Paragraph 16 <input type="text" /></p>
              <p>Paragraph 17 <input type="text" /></p>
              <p>Paragraph 18 <input type="text" /></p>
              <p>Paragraph 19 <input type="text" /></p>
              <p>Paragraph 20 <input type="text" /></p>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="content-right">
          <h4>Texts</h4>

          <p><strong>15.</strong> Norway is first of all a land for those who love nature. The breathtaking fjords in the southwest of the country and Europe's largest glacier are Norway's most attractive places, but there are many other reasons to visit this country in the north of Europe. There are wonderful opportunities to enjoy skiing, fishing and rock-climbing. Others can take pleasure in the charm of the Norwegian countryside, with its countless valleys, high mountain lakes and unbelievable views.
          </p>

          <p><strong>16.</strong> Many tourists coming to Norway in the summer prefer to stay in a cottage used by northern Norwegian fishermen during the winter cod fishing season. Equipped with all the necessary facilities, these cottages are leased to holidaymakers, providing an attractive form of accommodation. They will often be actually over the water. Catching your own fish and cooking it on the fire will add a few pleasant moments to your holiday.
          </p>

          <p><strong>17.</strong> Norway has a long history of fishing, although much of the high-quality shellfish and other species caught off the coast are exported. However, fish remains a common dish, along with meat, potatoes and other root vegetables, although tastes have changed in recent years to involve a wider international choice, including pizzas and burgers. The most popular traditional hot snack is a form of sausage, sold at numerous outlets.
          </p>

          <p><strong>18.</strong> Traditionally entertainment in the country is largely home-based, but this has been changing in recent years. Most Norwegians tend to go out only on Fridays and Saturdays, the rest of the week being fairly quiet. This is in no small part due to the high prices of food and drink, and the fact that the working day starts early. And at weekends, it is normal for Norwegians to enjoy drinks at home before leaving it as late as 11p.m.
          </p>

          <p><strong>19.</strong> Norwegians are generally sincere and polite, though communication doesn't often come easy it is usually up to you to break the ice and establish contact. They can be very direct and rarely say 'please', which may seem rude, but it's due to the fact that the Norwegian language rarely uses the word. On the other hand, they say 'thank you' for almost everything. They also tend to address people by their first name even on many formal occasions.
          </p>

          <p><strong>20.</strong> Norway is an expensive country. As labor is costly here, anything that can be seen as a 'service' will generally be more expensive than you expect. Transport costs can also be a killer, because the country is large and distances are long. But there is one good point: Norway has a high quality of tap water. So buying bottled drinking water is usually unnecessary and this will save your budget.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Part3
