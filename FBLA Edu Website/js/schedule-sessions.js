/**
 * TERRA – Generated tutoring & study sessions (Feb–Jul 2026), multiple per weekday.
 */
(function (global) {
  'use strict';

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  var Y = 2026;

  var TOPICS = {
    map: {
      title: 'Map Skills & Latitude/Longitude',
      tutor: 'Alex',
      desc: 'Review Unit 1: reading maps, directions, and coordinates.'
    },
    earth: {
      title: 'Earth & Space – Seasons & Time Zones',
      tutor: 'Jordan',
      desc: 'Unit 2: rotation, seasons, hemispheres, and time zones.'
    },
    continents: {
      title: 'Continents & Oceans Review',
      tutor: 'Sam',
      desc: 'The seven continents, five oceans, and major landforms.'
    },
    u13: {
      title: 'Unit 1–3 Study Group',
      tutor: 'Open to all',
      desc: 'Collaborative study for map skills, Earth & space, and continents.'
    },
    u4: {
      title: 'Physical Geography Study Group',
      tutor: 'Open to all',
      desc: 'Unit 4: landforms, water cycle, volcanoes, and erosion.'
    },
    u56: {
      title: 'Climate & Human Geo Study Group',
      tutor: 'Open to all',
      desc: 'Units 5–6: climate, weather, population, and sustainability.'
    },
    climate: {
      title: 'Climate & Weather Drop-In',
      tutor: 'Jordan',
      desc: 'Unit 5: climate zones, weather patterns, and exam prep.'
    },
    human: {
      title: 'Human & Environmental Geography',
      tutor: 'Sam',
      desc: 'Unit 6: population, culture, resources, and sustainability.'
    }
  };

  var SLOTS = {
    1: [
      { t: '10:30 AM', e: '11:30 AM', k: 'map', ty: 'tutor' },
      { t: '4:00 PM', e: '5:00 PM', k: 'earth', ty: 'tutor' }
    ],
    2: [
      { t: '9:00 AM', e: '10:00 AM', k: 'continents', ty: 'tutor' },
      { t: '12:30 PM', e: '1:45 PM', k: 'u13', ty: 'study' },
      { t: '3:30 PM', e: '4:30 PM', k: 'map', ty: 'tutor' },
      { t: '5:15 PM', e: '6:30 PM', k: 'u4', ty: 'study' }
    ],
    3: [
      { t: '11:00 AM', e: '12:15 PM', k: 'earth', ty: 'tutor' },
      { t: '2:00 PM', e: '3:00 PM', k: 'u56', ty: 'study' },
      { t: '4:30 PM', e: '5:45 PM', k: 'climate', ty: 'tutor' }
    ],
    4: [
      { t: '10:00 AM', e: '11:00 AM', k: 'map', ty: 'tutor' },
      { t: '1:00 PM', e: '2:15 PM', k: 'human', ty: 'tutor' },
      { t: '3:45 PM', e: '5:00 PM', k: 'u13', ty: 'study' }
    ],
    5: [
      { t: '11:30 AM', e: '12:30 PM', k: 'continents', ty: 'tutor' },
      { t: '3:00 PM', e: '4:00 PM', k: 'u4', ty: 'study' },
      { t: '5:00 PM', e: '6:00 PM', k: 'earth', ty: 'tutor' }
    ],
    6: [
      { t: '9:30 AM', e: '10:45 AM', k: 'u13', ty: 'study' },
      { t: '11:00 AM', e: '12:00 PM', k: 'climate', ty: 'tutor' },
      { t: '1:30 PM', e: '2:45 PM', k: 'map', ty: 'tutor' },
      { t: '3:30 PM', e: '4:45 PM', k: 'u56', ty: 'study' }
    ]
  };

  function meetingSlug(topicKey, mo, da, si) {
    return 'terra-' + topicKey + '-' + mo + pad(da) + '-' + si;
  }

  function build() {
    var list = [];
    for (var mo = 2; mo <= 7; mo++) {
      var dim = new Date(Y, mo, 0).getDate();
      for (var da = 1; da <= dim; da++) {
        var wd = new Date(Y, mo - 1, da).getDay();
        if (wd === 0) continue;
        var slots = SLOTS[wd];
        if (!slots) continue;
        var dateStr = Y + '-' + pad(mo) + '-' + pad(da);
        for (var si = 0; si < slots.length; si++) {
          var sl = slots[si];
          var topic = TOPICS[sl.k];
          if (!topic) continue;
          list.push({
            id: dateStr + '-' + si,
            title: topic.title,
            tutor: topic.tutor,
            date: dateStr,
            time: sl.t,
            endTime: sl.e,
            type: sl.ty,
            desc: topic.desc,
            meetingLink: 'https://meet.google.com/' + meetingSlug(sl.k, mo, da, si)
          });
        }
      }
    }
    return list;
  }

  global.TERRA_SESSIONS_LIST = build();
})(typeof window !== 'undefined' ? window : globalThis);
