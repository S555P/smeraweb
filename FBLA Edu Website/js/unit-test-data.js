/**
 * TERRA – 20-question unit mastery tests (one per unit)
 */
window.TERRA_UNIT_TESTS = (function () {
  function q(question, options, correctIndex) {
    return { question: question, options: options, correctIndex: correctIndex };
  }
  var units = {
    1: [
      q('What does geography study?', ['Only maps', 'Earth’s places, people, and environments', 'Only weather'], 1),
      q('Physical geography focuses on:', ['Cities', 'Natural features like landforms and climate', 'Languages'], 1),
      q('A political map shows:', ['Mountains', 'Countries and borders', 'Rainfall'], 1),
      q('The four cardinal directions are:', ['Up, Down, Left, Right', 'North, South, East, West'], 1),
      q('A map legend explains:', ['Directions', 'What symbols mean', 'Scale'], 1),
      q('Latitude measures distance:', ['East and west', 'North and south of the Equator'], 1),
      q('Longitude measures distance from:', ['The Equator', 'The Prime Meridian'], 1),
      q('Northeast is a(n):', ['Cardinal direction', 'Intermediate direction'], 1),
      q('Human geography might study:', ['Rivers', 'Cities and culture', 'Volcanoes'], 1),
      q('A physical map shows:', ['Governments', 'Landforms like mountains and rivers'], 1),
      q('The Equator is a line of:', ['Longitude', 'Latitude'], 1),
      q('Map symbols can stand for:', ['Only cities', 'Cities, roads, water, and more'], 1),
      q('Weather is studied in physical geography.', ['True', 'False'], 0),
      q('The Prime Meridian is at 0° longitude.', ['True', 'False'], 0),
      q('Climate maps show:', ['Borders', 'Temperature and rainfall patterns'], 1),
      q('Geography includes both physical and human aspects.', ['True', 'False'], 0),
      q('South is opposite to:', ['East', 'North', 'West'], 1),
      q('A compass rose shows:', ['Distance', 'Directions'], 1),
      q('Latitude and longitude give a unique position on Earth.', ['True', 'False'], 0),
      q('The key is another name for the map legend.', ['True', 'False'], 0)
    ],
    2: [
      q('Earth’s shape is best described as:', ['Flat', 'A sphere (oblate spheroid)', 'A cube'], 1),
      q('Rotation causes:', ['Seasons', 'Day and night'], 1),
      q('Revolution is Earth’s:', ['Spin on its axis', 'Orbit around the Sun'], 1),
      q('One rotation takes about:', ['One year', '24 hours'], 1),
      q('Seasons are mainly caused by:', ['Distance from the Sun', 'Earth’s tilted axis and orbit'], 1),
      q('The Equator divides Earth into:', ['Eastern and Western', 'Northern and Southern Hemispheres'], 1),
      q('There are about how many time zones?', ['12', '24', '36'], 1),
      q('As you travel east, time gets:', ['Earlier', 'Later'], 1),
      q('The side of Earth facing the Sun has:', ['Night', 'Daylight'], 1),
      q('When the Northern Hemisphere is tilted toward the Sun, it is:', ['Winter there', 'Summer there'], 1),
      q('The Prime Meridian helps divide:', ['Northern and Southern', 'Eastern and Western Hemispheres'], 1),
      q('Earth rotates 360° in:', ['12 hours', '24 hours'], 1),
      q('Rotation and revolution are the same thing.', ['True', 'False'], 1),
      q('The Southern Hemisphere has winter when the North has summer.', ['True', 'False'], 0),
      q('Going west you set your clock back.', ['True', 'False'], 0),
      q('Day and night happen because Earth rotates.', ['True', 'False'], 0),
      q('One revolution takes about one year.', ['True', 'False'], 0),
      q('Australia is in the Southern Hemisphere.', ['True', 'False'], 0),
      q('Time zones are based on Earth’s rotation and longitude.', ['True', 'False'], 0),
      q('Spring and fall occur when the hemispheres get similar sunlight.', ['True', 'False'], 0)
    ],
    3: [
      q('How many continents are there?', ['5', '6', '7'], 2),
      q('How many oceans are there?', ['3', '5', '7'], 1),
      q('The largest ocean is the:', ['Atlantic', 'Pacific', 'Indian'], 1),
      q('North America is in the:', ['Eastern Hemisphere', 'Western Hemisphere'], 1),
      q('The Himalayas are in:', ['Europe', 'Asia', 'Africa'], 1),
      q('The Amazon rainforest is in:', ['Africa', 'South America', 'Asia'], 1),
      q('Climate near the Equator is generally:', ['Cold', 'Hot'], 1),
      q('The Rocky Mountains are in North America.', ['True', 'False'], 0),
      q('Asia is in the Eastern Hemisphere.', ['True', 'False'], 0),
      q('Antarctica is around the South Pole.', ['True', 'False'], 0),
      q('Australia lies between the Indian and Pacific Oceans.', ['True', 'False'], 0),
      q('Landforms affect where people live.', ['True', 'False'], 0),
      q('Brazil is in South America.', ['True', 'False'], 0),
      q('Latitude affects climate.', ['True', 'False'], 0),
      q('Egypt is in Africa.', ['True', 'False'], 0),
      q('The Great Plains are in North America.', ['True', 'False'], 0),
      q('Mountains can affect local climate.', ['True', 'False'], 0),
      q('Oceans can influence climate.', ['True', 'False'], 0),
      q('The Andes are in South America.', ['True', 'False'], 0),
      q('Every continent has multiple countries.', ['True', 'False'], 0)
    ],
    4: [
      q('Mountains are:', ['Flat lowlands', 'High, steep landforms'], 1),
      q('Plains are generally:', ['Steep', 'Flat or gently rolling'], 1),
      q('A plateau is flat and:', ['Below sea level', 'Raised above surrounding land'], 1),
      q('Deserts get:', ['Lots of rain', 'Very little rain'], 1),
      q('Rivers are:', ['Standing water', 'Flowing water'], 1),
      q('Volcanoes form when:', ['Water freezes', 'Molten rock reaches the surface'], 1),
      q('Earthquakes are caused by:', ['Wind', 'Movement of Earth’s crust'], 1),
      q('Weathering:', ['Moves material', 'Breaks down rocks'], 1),
      q('Erosion:', ['Breaks down rocks', 'Moves material away'], 1),
      q('Evaporation is when water:', ['Falls as rain', 'Turns to vapor'], 1),
      q('Precipitation includes:', ['Only evaporation', 'Rain and snow'], 1),
      q('Oceans contain salt water.', ['True', 'False'], 0),
      q('Volcanoes and earthquakes are related to plate tectonics.', ['True', 'False'], 0),
      q('The water cycle repeats continuously.', ['True', 'False'], 0),
      q('Condensation helps form clouds.', ['True', 'False'], 0),
      q('All deserts are hot.', ['True', 'False'], 1),
      q('Weathering and erosion shape landforms over time.', ['True', 'False'], 0),
      q('Rivers can be used for transport.', ['True', 'False'], 0),
      q('Magma is molten rock.', ['True', 'False'], 0),
      q('Runoff moves water back to oceans and lakes.', ['True', 'False'], 0)
    ],
    5: [
      q('Weather describes:', ['Long-term patterns', 'Short-term conditions'], 1),
      q('Climate describes:', ['Today’s conditions', 'Long-term patterns'], 1),
      q('Tropical zones are generally:', ['Cold', 'Hot and wet'], 1),
      q('Polar zones are:', ['Hot', 'Cold'], 1),
      q('Latitude affects climate because:', ['It doesn’t', 'Distance from Equator affects sunlight'], 1),
      q('Altitude (elevation) can make a place:', ['Warmer', 'Colder'], 1),
      q('Hurricanes are:', ['Mild weather', 'Extreme weather events'], 1),
      q('Tsunamis are often caused by:', ['Wind', 'Underwater earthquakes'], 1),
      q('Human activities can:', ['Not affect climate', 'Change the climate'], 1),
      q('Burning fossil fuels can:', ['Cool the planet', 'Warm the planet'], 1),
      q('Weather can change daily.', ['True', 'False'], 0),
      q('Climate is what you expect over many years.', ['True', 'False'], 0),
      q('Oceans can moderate climate.', ['True', 'False'], 0),
      q('Wind patterns affect climate.', ['True', 'False'], 0),
      q('We can prepare for some extreme weather.', ['True', 'False'], 0),
      q('Natural disasters only affect the environment.', ['True', 'False'], 1),
      q('Cutting forests can affect climate.', ['True', 'False'], 0),
      q('Climate change can affect ecosystems.', ['True', 'False'], 0),
      q('Human activity has no effect on weather.', ['True', 'False'], 1),
      q('Many factors work together to create climate.', ['True', 'False'], 0)
    ],
    6: [
      q('Population refers to:', ['Animals only', 'How many people live in a place'], 1),
      q('Settlements include:', ['Only cities', 'Cities, towns, and villages'], 1),
      q('Culture includes:', ['Only language', 'Language, food, customs, beliefs'], 1),
      q('Cities have:', ['Few people', 'Many people and dense development'], 1),
      q('Rural areas often have:', ['Only skyscrapers', 'Farms and open land'], 1),
      q('Resources include:', ['Only gold', 'Water, minerals, food, and more'], 1),
      q('Trade is:', ['Using resources at home only', 'Exchanging goods between places'], 1),
      q('Conservation means:', ['Using all resources quickly', 'Protecting resources and species'], 1),
      q('Sustainability aims to:', ['Use everything now', 'Meet needs so future generations can too'], 1),
      q('Human impact includes:', ['Only natural events', 'Building, farming, mining, pollution'], 1),
      q('Resources can influence where people settle.', ['True', 'False'], 0),
      q('Different places can have different cultures.', ['True', 'False'], 0),
      q('Urban means city; rural means countryside.', ['True', 'False'], 0),
      q('Trade connects different parts of the world.', ['True', 'False'], 0),
      q('Recycling supports sustainability.', ['True', 'False'], 0),
      q('Settlements are only in rural areas.', ['True', 'False'], 1),
      q('Geography can influence culture.', ['True', 'False'], 0),
      q('Places trade because they have different resources.', ['True', 'False'], 0),
      q('Understanding impact helps us make better choices.', ['True', 'False'], 0),
      q('We should not care about future generations.', ['True', 'False'], 1)
    ]
  };
  return {
    getUnitName: function (u) {
      var names = { 1: 'Geography Basics & Map Skills', 2: 'Earth & Space', 3: 'Continents & Oceans', 4: 'Physical Geography', 5: 'Climate & Weather', 6: 'Human & Environmental Geography' };
      return names[u] || '';
    },
    getQuestions: function (unit) {
      return units[unit] || [];
    }
  };
})();
