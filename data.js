var APP_DATA = {
  "scenes": [
    {
      "id": "0-storms-a-brewing",
      "name": "Storm's a-Brewing",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2992,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.654403801106504,
          "pitch": 0.3335228365209808,
          "rotation": 0,
          "target": "1-grab-n-go"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 0.48822650160200354,
          "pitch": -0.14530870806467533,
          "title": "Storm's a-Brewing",
          "text": "A handy stop for students to grab a quick breakfast and coffee on their way to class."
        },
        {
          "yaw": -2.402164722218018,
          "pitch": 0.11521418288798735,
          "title": "Storm's a-Brewing Alcove",
          "text": "A corner full of tables separate from the rest of Storm's a-Brewing. Slightly out of the way, should anyone need it,"
        }
      ]
    },
    {
      "id": "1-grab-n-go",
      "name": "Grab n Go",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2992,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.9470317787332192,
          "pitch": 0.2586840055356703,
          "rotation": 0,
          "target": "2-makerspace-1"
        },
        {
          "yaw": 2.8272743313092423,
          "pitch": 0.18872274161285318,
          "rotation": 0,
          "target": "0-storms-a-brewing"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -0.283648290820123,
          "pitch": 0.4603700889205715,
          "title": "Storm's Grab n Go",
          "text": "The Grab n Go is open through lunch and dinner hours, in case students need something quick."
        },
        {
          "yaw": -1.3274157877202466,
          "pitch": 0.20960261577906536,
          "title": "Printer",
          "text": "One of many printers on campus for students to print any physical copies they need."
        }
      ]
    },
    {
      "id": "2-makerspace-1",
      "name": "MakerSpace 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2992,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.06485344672949367,
          "pitch": 0.14337596184259382,
          "rotation": 0,
          "target": "3-makerspace-2"
        },
        {
          "yaw": -1.8808022478650095,
          "pitch": 0.6570107026784839,
          "rotation": 0,
          "target": "1-grab-n-go"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -1.2445484263178876,
          "pitch": 0.25152632233639416,
          "title": "Mug Printer",
          "text": "A machine for printing a design on to mugs. Be careful, they come out hot."
        },
        {
          "yaw": -0.6580708958795078,
          "pitch": 0.16316398973218682,
          "title": "T-Shirt Press",
          "text": "This is for printing a design onto a top or other articles of clothing."
        }
      ]
    },
    {
      "id": "3-makerspace-2",
      "name": "Makerspace 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2992,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.11613511501172269,
          "pitch": 0.2548111143050562,
          "rotation": 0,
          "target": "4-makerspace-3"
        },
        {
          "yaw": 3.049014570861008,
          "pitch": 0.18716338433503488,
          "rotation": 0,
          "target": "2-makerspace-1"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -1.0429240772061572,
          "pitch": 0.552049315798369,
          "title": "Cricut Maker",
          "text": "A machine that quickly and precisely cuts or writes on flat material to print intricate designs."
        },
        {
          "yaw": -3.040204315597986,
          "pitch": 0.8439236642515784,
          "title": "Facilities Whiteboard",
          "text": "Lists all of the machines available in the MakerSpace"
        }
      ]
    },
    {
      "id": "4-makerspace-3",
      "name": "MakerSpace 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2992,
      "initialViewParameters": {
        "yaw": -0.016418610100497943,
        "pitch": -0.07642377308859061,
        "fov": 1.3848081938437478
      },
      "linkHotspots": [
        {
          "yaw": 0.1531417700056643,
          "pitch": 0.1871543492700134,
          "rotation": 0,
          "target": "5-makerspace-4"
        },
        {
          "yaw": 2.8528180703862827,
          "pitch": 0.36602798872832487,
          "rotation": 0,
          "target": "3-makerspace-2"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -1.0977658005068776,
          "pitch": 0.13003323940420586,
          "title": "&nbsp;Arduino",
          "text": "A station with an Arduino arm that can be programmed for multiple situations."
        },
        {
          "yaw": 0.7776284921191454,
          "pitch": 0.00982161162484374,
          "title": "Prusa PC and Printers",
          "text": "A PC that is primarily for configuring and slicing stl files to then be uploaded to the Prusa 3D printers. These range from the MK3S to the MK4"
        }
      ]
    },
    {
      "id": "5-makerspace-4",
      "name": "MakerSpace 4",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2992,
      "initialViewParameters": {
        "yaw": -0.04498274175484873,
        "pitch": 0.04151609806158163,
        "fov": 1.3848081938437478
      },
      "linkHotspots": [
        {
          "yaw": -0.4203704899566407,
          "pitch": 0.3048373828643509,
          "rotation": 0,
          "target": "4-makerspace-3"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -1.6236945403518135,
          "pitch": 0.0012904416558594534,
          "title": "Industrial Printer",
          "text": "A 3D printer that is capable of printing larger parts out of stronger materials."
        },
        {
          "yaw": 0.47552564819234,
          "pitch": 0.01372148338816892,
          "title": "Electronics Station",
          "text": "A station containing circuitry for computing like Raspberry Pi. Includes soldering, heat guns, and cable management tools."
        }
      ]
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
