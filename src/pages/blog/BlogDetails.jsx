import React from 'react';
import Image1 from '../../assets/blogImages/Image1.png';
import Image2 from '../../assets/blogImages/Image2.png';
import Image3 from '../../assets/blogImages/Image3.png';
import Image4 from '../../assets/blogImages/Image4.png';
import Image5 from '../../assets/blogImages/Image5.png';
import Image6 from '../../assets/blogImages/Image6.png';
import Image7 from '../../assets/blogImages/Image7.png';
import Image8 from '../../assets/blogImages/Image8.png';
import Image9 from '../../assets/blogImages/Image9.png';
import Image10 from '../../assets/blogImages/Image10.png';
import Image11 from '../../assets/blogImages/Image11.png';
import Image12 from '../../assets/blogImages/Image12.png';
import { Link, useParams } from 'react-router-dom';
import { useEffect } from 'react';


const blogData = [
  {
    id: 1,
    image: Image1,
    description: "How to prepare a delicious gluten-free sushi",
    ingredients: [
      "2 cups sushi rice",
      "2 ½ cups water",
      "3 tablespoons rice vinegar",
      "1 tablespoon sugar",
      "½ teaspoon salt",
      "5 sheets of nori (seaweed)",
      "1 cucumber, julienned",
      "1 avocado, sliced",
      "1 carrot, julienned",
      "Cooked shrimp or imitation crab (make sure it’s gluten-free)",
      "Gluten-free soy sauce, for dipping"
    ],
    howTo: `Rinse the sushi rice until water runs clear. Cook rice with water in a rice cooker or stovetop.
Mix rice vinegar, sugar, and salt in a small saucepan over low heat until dissolved.
Stir this seasoning into the cooked rice while warm, then cool to room temperature.
Lay nori sheet shiny side down on bamboo mat.
Wet hands, spread rice thinly leaving 1 inch at top.
Arrange cucumber, carrot, avocado, and shrimp horizontally.
Roll tightly from bottom with bamboo mat, apply gentle pressure.
Slice roll with sharp wet knife into bite-sized pieces.
Serve with gluten-free soy sauce. Enjoy!`
  },

  {
  id: 2,
  image: Image2,
  description: "Exclusive baking lessons from the pastry king",
  ingredients: [
    "2 cups all-purpose flour",
    "1 cup unsalted butter (softened)",
    "1 cup granulated sugar",
    "4 large eggs",
    "1 tsp vanilla extract",
    "1 tsp baking powder",
    "½ tsp salt",
    "1 cup milk",
    "Decorative icing, fruits or nuts as per lesson theme"
  ],
  howTo: `Preheat oven to 350°F (175°C). Grease and flour your baking pan.
In a large bowl, cream the butter and sugar until fluffy.
Add eggs one at a time, beating well after each. Stir in vanilla.
In a separate bowl, whisk flour, baking powder, and salt.
Gradually add dry ingredients to the butter mixture, alternating with milk.
Pour batter into pan and bake for 30–35 minutes or until golden brown.
Cool completely before decorating with icing or toppings taught in the lessons.
Master baking techniques like piping, layering, and fondant work from the pastry king's guidance!`
},

{
  id: 3,
  image: Image3,
  description: "How to prepare the perfect fries in an air fryer",
  ingredients: [
    "4 large russet potatoes",
    "2 tablespoons olive oil",
    "1 teaspoon garlic powder",
    "1 teaspoon paprika",
    "Salt and pepper to taste",
    "Chopped parsley (optional)",
    "Dipping sauce of your choice"
  ],
  howTo: `Peel the potatoes (or leave skin on for rustic fries) and cut into thin sticks.
Soak the fries in cold water for 30 minutes to remove excess starch.
Drain and dry them completely with a towel.
Toss the fries in a bowl with olive oil, garlic powder, paprika, salt, and pepper.
Preheat the air fryer to 380°F (193°C) for 3–5 minutes.
Add fries in a single layer (avoid overcrowding) and air fry for 15–18 minutes, shaking halfway through.
For extra crispiness, air fry an additional 2–3 minutes.
Serve hot with chopped parsley and your favorite sauce.`
},


  {
  id: 4,
  image: Image4,
  description: "How to prepare delicious chicken tenders",
  ingredients: [
    "1 lb chicken breast tenders",
    "1 cup buttermilk",
    "1 teaspoon paprika",
    "1 teaspoon garlic powder",
    "Salt and pepper to taste",
    "1 ½ cups breadcrumbs",
    "½ cup grated Parmesan cheese",
    "2 eggs, beaten",
    "Cooking spray or oil"
  ],
  howTo: `Marinate chicken tenders in buttermilk, paprika, garlic powder, salt, and pepper for at least 1 hour.
Preheat oven to 400°F (200°C) or heat air fryer.
In one bowl, beat eggs. In another, combine breadcrumbs and Parmesan.
Dip each tender first in egg, then coat well with the breadcrumb mix.
Place tenders on a baking sheet or air fryer basket. Lightly spray with oil.
Bake or air fry for 15–20 minutes until golden brown and fully cooked.
Serve with dipping sauces like honey mustard or ranch.`
}
,

 {
  id: 5,
  image: Image5,
  description: "How to make rich and gooey hot lava chocolate cakes with a molten center, perfect for dessert lovers",
  ingredients: [
    "4 ounces (115g) bittersweet or semi-sweet chocolate, chopped",
    "½ cup (115g) unsalted butter",
    "1 cup (120g) powdered sugar",
    "2 large eggs",
    "2 large egg yolks",
    "6 tablespoons all-purpose flour",
    "1 teaspoon vanilla extract",
    "Pinch of salt",
    "Butter and cocoa powder (for greasing ramekins)"
  ],
  howTo: `Preheat your oven to 425°F (220°C). Butter four 6-ounce ramekins and dust them lightly with cocoa powder to prevent sticking.

In a microwave-safe bowl, melt the chopped chocolate and butter together in 20-second intervals, stirring between each until smooth. Set aside to cool slightly.

In a mixing bowl, whisk together powdered sugar, eggs, and egg yolks until smooth and pale.

Add the melted chocolate mixture to the eggs and sugar, stirring gently to combine.

Add the flour, vanilla extract, and a pinch of salt. Fold everything together just until combined—do not overmix.

Divide the batter evenly among the prepared ramekins.

Place the ramekins on a baking sheet and bake for 12–14 minutes, until the edges are firm but the centers are still soft.

Remove from the oven and let the cakes rest for 1 minute.

Run a knife around the edges to loosen, then invert each ramekin onto a dessert plate.

Serve immediately, optionally with a scoop of vanilla ice cream or fresh berries for an indulgent treat. Enjoy your molten, gooey hot lava chocolate cake!`
}
,


 {
  id: 6,
  image: Image6,
  description: "How to make a spicy and flavorful  burger with crispy potato ",
  ingredients: [
    "4 medium potatoes, boiled and mashed",
    "1 teaspoon mustard seeds",
    "1 teaspoon turmeric powder",
    "1 teaspoon red chili powder",
    "1 teaspoon garam masala",
    "2 tablespoons chopped coriander leaves",
    "2-3 green chilies, finely chopped",
    "1 tablespoon ginger-garlic paste",
    "Salt to taste",
    "1 cup chickpea flour (besan)",
    "Water (for batter)",
    "Oil for deep frying",
    "8 pav buns (soft bread rolls)",
    "1 large onion, finely sliced",
    "2 medium tomatoes, finely chopped",
    "1 teaspoon chaat masala",
    "1 teaspoon cumin powder",
    "1 tablespoon lemon juice",
    "Green chutney (optional)",
    "Tamarind chutney (optional)",
    "Butter for toasting buns"
  ],
  howTo: `Prepare the vada filling first. Heat a little oil in a pan and add mustard seeds. When they splutter, add ginger-garlic paste and green chilies. Sauté for a minute.

Add turmeric powder, red chili powder, garam masala, and salt. Mix well.

Add the mashed potatoes and chopped coriander leaves. Combine everything thoroughly and cook for 2-3 minutes. Remove from heat and let it cool.

Divide the potato mixture into equal portions and shape each into a round ball.

Prepare the chickpea flour batter by mixing besan with enough water to make a thick, smooth batter. Add a pinch of salt.

Heat oil in a deep frying pan.

Dip each potato ball into the batter, coat evenly, and deep fry until golden and crispy. Drain on paper towels.

For the onion-tomato masala, combine sliced onions, chopped tomatoes, chaat masala, cumin powder, lemon juice, and salt. Mix well and set aside.

Slice the pav buns horizontally and lightly butter the inner sides. Toast them on a hot pan until golden brown.

Assemble the Vadapav burger by spreading green chutney and tamarind chutney (if using) inside the bun.

Place a hot vada on the bottom half, top with a generous amount of onion-tomato masala, then cover with the other half of the bun.

Serve immediately with extra chutneys or fried green chilies for an authentic street-style Vadapav experience!`
}

,


  {
  id: 7,
  image: Image7,
  description: "How to make a creamy, rich strawberry cheesecake ",
  ingredients: [
    "1 ½ cups graham cracker crumbs",
    "¼ cup granulated sugar",
    "6 tablespoons unsalted butter, melted",
    "24 ounces (3 packages) cream cheese, softened",
    "1 cup granulated sugar",
    "1 teaspoon vanilla extract",
    "3 large eggs",
    "½ cup sour cream",
    "2 tablespoons all-purpose flour",
    "1 cup fresh strawberries, chopped",
    "½ cup strawberry glaze or strawberry jam (optional, for topping)",
    "Whole strawberries for garnish"
  ],
  howTo: `Preheat your oven to 325°F (160°C). Grease a 9-inch springform pan and set aside.

In a medium bowl, mix the graham cracker crumbs, ¼ cup sugar, and melted butter until combined and crumbly.

Press the crumb mixture firmly into the bottom of the prepared pan to form an even crust. Bake for 10 minutes, then remove from oven and let cool while preparing the filling.

In a large mixing bowl, beat the softened cream cheese with an electric mixer until smooth and creamy.

Gradually add 1 cup sugar and vanilla extract, beating until well combined.

Add the eggs one at a time, beating on low speed after each addition just until blended. Avoid overmixing.

Mix in the sour cream and flour until fully incorporated.

Fold in the chopped strawberries gently to distribute them throughout the batter.

Pour the cheesecake batter over the cooled crust, smoothing the top with a spatula.

Bake for 55–65 minutes, or until the edges are set but the center still slightly jiggles when shaken.

Turn off the oven and leave the cheesecake inside with the door slightly open for 1 hour to cool gradually.

Remove from the oven and chill in the refrigerator for at least 4 hours or overnight.

Before serving, spread strawberry glaze or jam on top if using, and garnish with whole fresh strawberries.

Slice with a sharp knife dipped in hot water for clean cuts, then enjoy your creamy, fruity homemade strawberry cheesecake!`
}
,

 {
  id: 8,
  image: Image8,
  description: "How to make restaurant-style pizza with a crispy crust and flavorful toppings at home",
  ingredients: [
    "2 ¼ teaspoons active dry yeast (1 packet)",
    "1 ½ cups warm water (around 110°F / 45°C)",
    "3 ½ cups all-purpose flour (plus extra for dusting)",
    "2 tablespoons olive oil",
    "1 teaspoon sugar",
    "1 teaspoon salt",
    "½ cup pizza sauce (store-bought or homemade)",
    "1 ½ cups shredded mozzarella cheese",
    "Toppings of choice: sliced onions, bell peppers, mushrooms, olives, pepperoni, etc.",
    "Dried oregano and chili flakes (optional, for garnish)",
    "Cornmeal (optional, for dusting baking surface)"
  ],
  howTo: `Start by activating the yeast. In a small bowl, combine the warm water, sugar, and yeast. Let it sit for 5–10 minutes until the top becomes foamy — a sign that your yeast is alive and ready to work.

In a large mixing bowl, combine the flour and salt. Make a well in the center and pour in the activated yeast mixture and olive oil. Mix with a wooden spoon or your hands until a rough dough forms.

Turn the dough out onto a lightly floured surface and knead it for about 8–10 minutes until smooth and elastic. If the dough is too sticky, sprinkle a little more flour as needed.

Place the kneaded dough in a greased bowl, cover it with a damp cloth or plastic wrap, and let it rise in a warm place for 1–1.5 hours or until doubled in size.

Once risen, punch down the dough and divide it into two equal portions for medium pizzas or keep it whole for one large pizza. Roll out the dough into a round shape on a floured surface or a board dusted with cornmeal.

Transfer the dough to a pizza stone or baking sheet. Preheat your oven to the highest setting (450–500°F / 230–260°C) at least 20 minutes in advance to ensure a crispy base.

Spread a thin layer of pizza sauce over the dough, leaving a small border at the edges. Sprinkle shredded mozzarella evenly, then top with your choice of veggies or meats.

Bake for 12–15 minutes until the crust is golden and the cheese is bubbly and slightly browned.

Remove from the oven and sprinkle with dried oregano or chili flakes if desired. Let it rest for 2 minutes, then slice and enjoy your homemade pizza — crispy, cheesy, and made just the way you like it!`
},


 {
  id: 9,
  image: Image9,
  description: "7 Baking Gadgets Every Home Baker Should Have",
  ingredients: [
    "Digital kitchen scale",
    "Silicone baking mat",
    "Stand mixer or hand mixer",
    "Oven thermometer",
    "Cooling rack",
    "Measuring cups and spoons",
    "Piping bags and tips"
  ],
  howTo: `1. **Digital Kitchen Scale** – A must-have for accuracy. Unlike using cups, weighing your ingredients ensures your flour, sugar, and other components are exact, which is critical in baking where small changes affect results.

2. **Silicone Baking Mat** – This reusable mat replaces parchment paper and ensures your cookies and pastries don’t stick. It also distributes heat evenly and makes clean-up effortless.

3. **Stand Mixer or Hand Mixer** – Creaming butter, whipping egg whites, and kneading dough become easier and more efficient. A stand mixer with a dough hook saves time and energy, especially for heavy batters and bread doughs.

4. **Oven Thermometer** – Many ovens run hot or cold. This inexpensive tool lets you monitor the real internal temperature so your bakes rise properly and don’t overcook or collapse.

5. **Cooling Rack** – Once baked, letting cakes and cookies cool on a rack prevents soggy bottoms and promotes even cooling. It’s a simple tool that makes a big difference in texture and presentation.

6. **Measuring Cups and Spoons** – Precision tools for dry and wet ingredients. Always level dry ingredients for accuracy, and use a clear glass or plastic cup with a spout for liquids.

7. **Piping Bags and Tips** – Whether you're decorating cupcakes, filling pastries, or shaping cookies, piping bags help you create beautiful, bakery-level designs. Keep a variety of tips on hand for borders, flowers, and writing.

With these seven essentials, your home baking will be cleaner, more precise, and more enjoyable. These gadgets don’t just make baking easier—they elevate your final results.`
},


 {
  id: 10,
  image: Image10,
  description: "How to prepare a delicious chapati roll packed with spicy veggies and tangy sauces",
  ingredients: [
    "4 whole wheat chapatis (fresh or leftover)",
    "1 tablespoon oil or butter",
    "1 onion, sliced thinly",
    "1 capsicum (bell pepper), julienned",
    "1 carrot, grated",
    "1 small cucumber, julienned (optional)",
    "1 boiled potato, mashed",
    "½ teaspoon cumin powder",
    "½ teaspoon garam masala",
    "¼ teaspoon red chili powder",
    "Salt to taste",
    "2 tablespoons green chutney (mint-coriander)",
    "2 tablespoons tomato ketchup or mayonnaise",
    "Fresh coriander leaves for garnish",
    "Lemon juice to taste"
  ],
  howTo: `Start by preparing the filling. Heat oil or butter in a pan over medium heat. Add sliced onions and sauté for 2-3 minutes until translucent. Add julienned capsicum, grated carrot, and mashed boiled potato. Cook for another 3-4 minutes.

Now, add cumin powder, garam masala, red chili powder, and salt. Mix well so the spices coat the vegetables evenly. Cook for 2 more minutes and turn off the heat. Squeeze a bit of lemon juice and sprinkle fresh chopped coriander over the mixture. Let it cool slightly.

Warm the chapatis on a skillet or tawa if they're cold. Spread a spoonful of green chutney down the center of each chapati. Add a drizzle of tomato ketchup or mayonnaise (or both if you prefer a tangy-creamy flavor combo).

Spoon a generous amount of the veggie filling onto each chapati, spreading it lengthwise. Optionally, add raw cucumber strips for a crunch.

To roll, fold in both sides of the chapati slightly, then roll it tightly from the bottom like a burrito. Secure with a toothpick if needed or wrap in foil for easy handling.

Serve warm with extra chutney or ketchup on the side. Chapati rolls are a healthy, portable, and customizable meal option that works for both kids and adults.`
}
,
{
    id: 11,
    image: Image11,
    description: "How to prepare spicy garlic soy noodles at home",
    ingredients: [
      "200g egg noodles or rice noodles",
    "4 cloves garlic, finely minced",
    "2 tablespoons soy sauce",
    "1 tablespoon dark soy sauce",
    "1 tablespoon oyster sauce",
    "1 teaspoon chili flakes (adjust to taste)",
    "1 tablespoon sesame oil",
    "1 tablespoon vegetable oil",
    "1 green onion, chopped",
    "1 small carrot, julienned",
    "½ bell pepper, thinly sliced",
    "Fresh cilantro or sesame seeds (for garnish)"
      // +10 more ideas
    ],
    howTo: `Begin by boiling a pot of water and cooking the noodles according to the package instructions. Once cooked, drain them and rinse under cold water to stop cooking and prevent sticking. Set aside.

In a small bowl, mix together the soy sauce, dark soy sauce, oyster sauce, chili flakes, and sesame oil. This is your flavorful sauce base.

Heat vegetable oil in a wok or large skillet over medium heat. Add the minced garlic and sauté for about 30 seconds until it turns fragrant and lightly golden—be careful not to burn it.

Add the julienned carrots and sliced bell peppers to the wok. Stir-fry for 2–3 minutes until just tender but still crisp.

Lower the heat slightly and pour in the sauce mixture. Stir it around the pan to coat the vegetables evenly.

Toss in the cooked noodles and use tongs to mix everything thoroughly, ensuring the noodles are coated with the sauce and garlic-infused oil.

Cook for an additional 2 minutes, stirring constantly to avoid sticking or burning.

Finish by tossing in the chopped green onions. Serve hot, garnished with fresh cilantro or a sprinkle of sesame seeds for extra flavor and texture.

Enjoy your spicy garlic soy noodles as a quick lunch, a light dinner, or a side with grilled meats or tofu.`

  },

  {
    id: 12,
    image: Image12,
    description: "Top 20 simple and quick desserts for kids",
    ingredients: [
      "Ice cream sundaes with sprinkles",
      "Frozen yogurt bark with fruit",
      "Chocolate chip cookies (quick mix)",
      "Pudding cups with crushed cookies",
      "Fruit kabobs with marshmallows",
      "Smoothie bowls topped with granola",
      "Rice pudding",
      "Mini muffins",
      "Jelly cups with whipped cream",
      "Cinnamon sugar tortilla chips"
      // +10 more ideas
    ],
    howTo: `Use pre-made pudding, yogurt, or cookie dough.
Keep steps simple and For chocolate-dipped items like strawberries, melt the chocolate gently using a microwave or double boiler, then let kids dip and decorate with sprinkles.

Roll-ups and parfaits can be assembled quickly using tortillas, fruit slices, granola, and yogurt — layering colorful ingredients makes the dessert visually appealing and fun.

Rice crispy treats and no-bake granola bars can be made by mixing ingredients and pressing into molds or trays. Let kids help shape or press.

Popsicles and frozen treats can be made by mixing yogurt with honey and fruits, then freezing them in molds or cups with sticks.

Always keep clean-up easy by using disposable plates or parchment paper when decorating.

Serve the desserts fresh or chilled depending on the recipe, and enjoy the process as much as the treat itself!`
  } 
  
]
const getRandomBlogs = (arr, num) => {
        const shuffled = [...arr].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, num);
    };

const BlogDetails = () => {
   

    const { id } = useParams();  
    const blogId = parseInt(id);
    const blog = blogData.find((item) => item.id === blogId);
    // if (!blog) return <div className="p-6">Blog not found.</div>;
   
     
    // Filter out the current blog
    const otherBlogs = blogData.filter(item => item.id !== blogId);
    // Shuffle and pick 3 random blog
     const randomBlogs = getRandomBlogs(otherBlogs, 3);

     
      useEffect(() => {
    const element = document.getElementById('blog-content');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [id]);
    if (!blog) return <div className="p-6">Blog not found.</div>;
    return (
        <div className=' p-4 md:p-8 xl:p-16 space-y-[60px]'>
            <div id='blog-content' className=" flex flex-col gap-[20px]">
                <div className='flex flex-col gap-[28px]'>
                    <h1 className="text-[32px] md:text-[55px] md:leading-[60px] font-medium ">{blog.description}</h1>
                    <img src={blog.image} alt="Blog" className="w-full h-[270px] md:h-[500px] lg:h-[650px] object-cover mx-auto rounded-[12px]" />
                </div>
                <div className='flex flex-col gap-[8px]'>
                    <h2 className='text-[24px] md:text-[28px] font-bold '>Ingredients:</h2>
                    <div>
                    {blog.ingredients.map((item, index) => (
                        <div key={index} className='text-[16px]'>{item}</div>
                    ))}
                    </div>
                </div>
                <div className='flex flex-col gap-[8px]'>
                    <h2 className=' text-[20px] md:text-[24px] font-semibold text-[#AD343E]'>Here's how to make this dish: </h2>
                    {blog.howTo.split('\n').map((line, idx) => (
                    <p  className='text-[16px]' key={idx}>{line}</p>
                    ))}
                </div>
            </div>
        {/* More Articles Section */}
        <div className="flex flex-col gap-[32px]">
            <div className='flex flex-col text-center gap-[12px]'>
                <h1 className="text-[32px] md:text-[55px] md:leading-[60px] font-semibold ">Read More Articles</h1>
                <p className=' text-[16px] md:text-[18px]'>We consider all the drivers of change gives you the components you need <br/> to change to create a truly happens.</p>
            </div>
         <div className="grid grid-cols-1 md:grid-cols-3  gap-6 items-stretch">
          {randomBlogs.map((article) => (
            <Link
              key={article.id}
              to={`/blog/${article.id}`}
              className="border rounded-lg hover:shadow-lg p-4  transition-shadow duration-300"
            >
              <img src={article.image} alt={article.description} className="w-full  h-[189px] md:h-[170px] lg:h-[270px] object-cover rounded-md mb-3" />
              <h3 className=" text-[16px] md:text-[18px] font-medium ">{article.description}</h3>
            </Link>
          ))}
        </div>
      </div>


        </div>
     
      

     

        
        
        
    );
};

export default BlogDetails;