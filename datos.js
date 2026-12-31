// Lo escribe el editor con el boton "Actualizar pagina". No trae las de solo mods ni las notas.
window.DATOS={
 "titulo": "Iceberg de MEGA maldito diablö",
 "niveles": [
  {
   "nombre": "Nivel 1",
   "imagen": "data:image/jpeg;base64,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",
   "refs": [
    {
     "t": "El concepto",
     "c": "Frases",
     "color": "#ffe14d",
     "d": "El inicio de media conversación",
     "q": "Puchan",
     "f": "10 nov 2026"
    },
    {
     "t": "Y está bien",
     "c": "Frases",
     "color": "#ffe14d",
     "d": "El final de la otra media",
     "q": "Joa",
     "f": "10 nov 2026"
    },
    {
     "t": ":enlasnubesmaje:",
     "c": "Emojis",
     "color": "#cdb8ff",
     "d": "Luin lo estrenó y se quedó en todo",
     "q": "Luin",
     "f": "15 nov 2026"
    },
    {
     "t": "Mega Maldito Diablo, la bebida",
     "c": "El server",
     "color": "#7df0ff",
     "d": "El trago que le da nombre al server",
     "q": "Joa",
     "f": "10 nov 2026"
    },
    {
     "t": "Deacapoints",
     "c": "Deacapoints",
     "color": "#ff9a8a",
     "d": "Los puntos por decir una diacachimba. El primer \"deaca points\" fue de Sat, un mes antes del bot",
     "q": "Sat",
     "f": "11 nov 2026"
    },
    {
     "t": "Hay que matarlo",
     "c": "Frases",
     "color": "#ffe14d",
     "d": "La solución por defecto",
     "q": "Zack",
     "f": "11 nov 2026"
    },
    {
     "t": "Charro Negro",
     "c": "El server",
     "color": "#7df0ff",
     "d": "El bar de la bebida. Incluye la rifa y el test de \"qué bebida del Charro Negro eres\"",
     "q": "Puchan",
     "f": "10 nov 2026"
    },
    {
     "t": "Panel de sonido",
     "c": "",
     "color": "#b8ffd9",
     "d": "",
     "q": "",
     "f": "30 dic 2026"
    },
    {
     "t": "ir a turquiarnos a denis con un bate de metal lleno de cemento cada uno",
     "c": "",
     "color": "#b8ffd9",
     "d": "",
     "q": "",
     "f": "30 dic 2026"
    }
   ]
  },
  {
   "nombre": "Nivel 2",
   "imagen": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCADoAOoDASIAAhEBAxEB/8QAGwAAAgMBAQEAAAAAAAAAAAAAAAMCBAUBBgf/xAA5EAABBAEDAgUCBAUDAwUAAAABAAIDEQQFEiExQQYTIlFhMnEUgZGhI0KxwdEHFVIWJDNicnOD8P/EABoBAAIDAQEAAAAAAAAAAAAAAAADAQIFBAb/xAAlEQACAgIDAAMAAgMBAAAAAAAAAQIRAyEEEjETQVEiMgUUYYH/2gAMAwEAAhEDEQA/AJwxhraPLh7p0THAOv8AJcHoO0tNd/ZNaOiVjGzYdtqkEUupoo4eqg817KZF91x30lUl4CKUwI5oXfXrSQ5x6XafO4WeRR6V3VakpHbDaOg+3RCLQpGBS4urndAAmtAoX1JUabwDwus4u+pFCuqGUbLDPSdoHA+eqfxYrlUxJtrrYPsrzRzahfhzzTQOBrjhR7plcKNeytkh9oVZGuVINB6hABtTUQx/oWJMDOfSomBu2gKVhcIVpY/wlTZT/CODuHAtR+DJ6uAF9Fbql0Kyj+l/lYsRMB4HPS0wCui6hXFttnDyEp0LT1A6UnIpQ1YJteFN+IHEbTtSjjSX2K0CFHb8pTg/ousjOBvHHF+yk0UAF1oXU1Io39AuE0gqJ4pRKSQE1F/AJ9l0dEqYgMNmrUSloErZRllMr7IASi/mhyh3IKhF3tVS0dbdNRRMGyfhS7LiFVsb4dtQfI2Jpc9waB3Kx9Q1mX1Nwg0gGjK7p+Sz/wAU57rys4PA5LWtB/crlyclLwZHE5HoXazhtBH4iM9uCuRapjSP2iT1drWA/WdMjA8vIsns1gI/Mqpm6niyNa8Rglv8zeHN+eOyR/uS/Bn+ue9hax9OLmmzf5q0CvC4uuF0LXQTkPHpcwmxf3W7pmuSOJZlMNdngghXhyVJ0zmzcaXp6BptSSoZGyNDmEOB6EJtrSg+0bOBqgQhCuQCEIQAIQhAAhCEACEIQAIQhAHGhdUGutTVVK0BwqNKdLnZRKCe2BxVM36WgDqVYJKjs9RO48jp2SZTvReNJ2Z3TqubBe7urhxSQDxd82osxTbtxAHThSpHT3j6yu1pcaAWJrGpEOfjtNMb9Th/Rb2qzswcEuFX0C+e5c78vJ8qCJ8skhND3K5eTkaXVHRhXd2ddqccjjHC1zg3guceEpjMrNk2jG3NP/Fq9RoXgV/plznW4i/LaKa1ewxNHx8RoEcbWgdmhZ2zQUdHzNvgzVJwHCJsLfYGinHwnqzGbHne33PUfmvqseOAOAApnGDhRpGy6h/w+FZul5unSuMkTtt9bIv9Ff0bK3OAEjwe7SdwH9wvrGboePlRlr4wb7+y8XrHgMxvM+E8tcOeFDZEol/S8ySBnr9UQ4sdB/hb8MrZY2vb0PRfO265m6NI6POge1vTzWHn8x3W3pPiUNDSdr4ZDYLTd/4K7uNyOtRfhncrjprsvT1qEuGdk8bZI3W0jgpi1bMqgQhCkAQhCABCEIAEIQgAQhCCGQaFMJbRwpDgJePUSX6SQeiiD3XbV07Ag4G7QOOqmeVzuqfGm7CziB7qVcJOXOMaB8h7BVUVHZZb0eY8SZT5s1uNE3fIRta0c2St7wz4Wh0SASS1LmSC5JK4HwPhL8OaODkP1OcF0rrEYPRo7lej6BZuWXZtm1x8dRVnGx0puIr7Lm+10N3d6SKOtfiJRuFUmDkpYjaOpP6qXpHV37qWOi2kMLDXRVpmUbrgqxcFH1pZewjkghUasH/JGHq+iYuowObLE08e3I+V811nRMvwzkDJiaZMF5p3sPv7L63PI1gJaHHtVLKyhDlQPicwOa4U5rhwVWDaEyx9kzF8KaxFkxiDd6q9N916UL5zk6dJ4ezvMgc445Ns/wDR8H+y9zpOot1LDjnbVnhw+Vr8XL2j1Zh8rC4Oy8hCF2HICEIQAIQhAAhCEACEIQQxYdx15Rv9yq80rWEgVyEp8gcXUevcLkXYesbZdBQTwqgyngAUDQ7pUk73dTQ9grRT8J+J/ZfBBFjkLocsoZMlkbiQeKJTGZMjepsfKt1lHaKdV9GnfCxtYe/KyocOM/U6jS0jkNbF5nUAXXcLH0pzs3V2zngNPASeRl/jQ/jY7ns9ZjxNgiZE3oxoaFyaTYp7u6g6pAD1+VmTfbw2EjjXggHnnsmMe4AgAD7lLHoPupFwCvBasm/wsNs9m/quudtF0FV/EMa7b5jb9rUp5CYiQf0QMU9FhstCgEuaZ4+lt/c0pNZQ5S3D0k2KHKqyXJ0Up3ZPW2gfdZ8skwJL2W33BV3Myomt5kaB3vssqTWMInaMiM9uCqKLZNpLZR1MRZMTmObuBFEFU/CuZ+BzX4Ep4P02tDLlxZW2JRuPQjuvPakTjZEGTGac11D+y6OPLpJHHyoKcD6CCuqvg5Iy8WOdo4eLP3VhbKd+GE1TBCEKSAQhCABCEIAEIQghmS92524rlqZuT2tLSDRR3skPDmnlOtLl7K0fReZaFg0eE6N24Gx0SU5jaarSE4bsjlTGLFcVDw80xPMpF30UNStsbWnueitaY3y8cA3wsvkyuVGtxor02JMovAa0UT1Kp5erNwW0Le+r29h91Xys4QCmg7uyxphPk7iXOHN3S5qO/VUhmb4tyog6iI/gDlYk3iDUc5wqaQe3VaLdFxpR/FkAPUm6tXcTSsWK/Ka02f5Sr/Qpxso6dl5e+pi4Orr2IXqdOzJJ2CIusbqB7gLPONHji3ix8DormnNbG8OB4LrKraJij0pAc3b2qlhZWccfEkbfIuluhwLLHsvEa/mtgyS1xoOFqsmPkrRgai7LyWne8taDfB5WBLpOdNbo3Su54o1a9DJO6clrG+juVOCaOE7ZZWt+L6IjIRKGjAg0/VcYNfK8ho7F9q+cqTLxpcTIaGzFv8M9nHstweU8bmOBHuDao52D57S+I7ZQbB9ympipRo3PBWo/jtOcx1BzDdf1/cL0K8P4TnOLrT4KIZkNJr2d1I/W17ha2GVwMTkQ6zYIQhOEAhCEACEIQAIQhBDKZi3bqANdgUl8ewVt2g+/VXaPNcJD4C51hwv27LkTOqM/0qdClSHc7jlWpMZ7BYO73pJDbPDefZNhJF5VJURZDyLNrQZA1rRYsjlLx8dzXb3ivYFWVSc7ehUmo6R5bVMojLo26jQHuVtxM8uBoo8NHC8tqZcM2JrT/wCSav3XrthazjmgsybuTNnBG46MzJY4OuR+5x5AqgoPnllf5O4NaKLiapo+VHLyfOlO0kFnAB4WFBDlaxrLMTIbNHgNf/Ef080/47Ksds6m2omzLrehYFOlkM38pkDQ5t+1nj9FyHWtOyiJYrhZe1soraT7Ejj9Vkf6m4kkebiNjwMWXFZjtbBDICGcOtwaRVOPHKp/6W6bK/Usp2TGz8NJE4Sw2S0C/SD9lof6icO1mY+dLv0aPexFs8Zaa3dCEYbHRbmk20HhZmlH8NqcuIx4kiAOx12QPYrbApZ01s1Me0maDnk4p2uIFdl888UzOOpxsvgh1r37Xf8Aac8heC8RwXrWNu+lxLT+1KiDxDofJixgXuDGgbnO6UFj5ni7ScSd2NEKINEyuEY/fla7Mdp1eIZRBwwA5gq2uf8AP2XhPFGm5Gm6jnxBsL25jXN8ySIP3MLgQWk/S4VV9V3cXBHJ/ZnDys0satI9MdR2NZkSQOggf9GTE4PYfuRx+q0MTLblRE2N7eHAdPuq/wDpvpM8HhvMbmMD8WZ1sbIKB45IBWbj4z9J1WQRFzsc8AX0F3SryMSg6iwwZJZFbRsYUb269iSgUA+yb7UveDovCvm2CPKi5MJDq7//AKl7aCRskMb2G2uaCD8UuriSuNHDzo1KxiEIXYcAIQhAAhCEACEIQQxY5QQusHC7XK5ljuNotYsdEUP+ItTI4UUtxa9LWHVdkaYoy9wIaObVTU852BiGSMXITTb6Krp+qZ+ZjvizIRVWJG8A/kuTJyekuqNTjf46U8fyyejIljGRrmGxo9LXFx+/Veod0XntMBm1p7z0Yy/1XoVyt2aeCKiim/Ca8vLurjfbhV3Qx4zr3PZf8zeVvw4bZIS43uItc/2wuHqDQPYhKTp+jWjAzZY9Qx24+W+GeFpupIweVXxyzHj8jBYxjO4iZtFr0f8As0JNlkd/+1DMbHjPqe3jsBwn/LKqsWscbujIwsWff5kjy0A/TXVaJ5U5nx3TBQ+EvcFRyVDYqi9h+rHeBVtteG8TNJyx7jkUva4UwYXRno8V+a8x4ixN58wCnDsgnqjMaHZkIljkLZWiiAufip3R+XkndG08bmggfr0S9OmEc+08b+FqOxhMD2PurdmvAWJPRmZWU98YY2WUsB4AdTR+STiMJl9LAR0N9Ar79P8AUDI0uF/yK1FFHCQAzY0dRXVU7N/YfGkis6EbdpA2kUt/w5OJ9Ix+bMYMZ/Lj+ixM11REjivZP8F5JrLxHG9jxIPsRz+4Xdwp1KjJ/wAji/h2PUIQELWMQEIQgAQhCABCEIIZBoIUglxyCRthTtLg1VF2mjpUH9D8LtrhIVcrT0CMjU2HLzMbHHQt3EfJKua1kxaXgiOOPdI0du6ZFAJM3Hnr1MO037LNyQzM1Vrpz/Da63N9wFg5bU3Z7DC1LFFLyg0nHdEXTvaW+Y0FoPWlpt9RAXcp7ZJy5hBaWiq9kR/U2zXKHH7FYnto24W7WNCk5ocKPRLGREG3vFKnk5LybaSADwQlpWh5PLfFHbWgbqr7LJyMpsIq7d2akajneWdjXesmiV3BxSz+LLy89B7KyvxEf9G4zZZ3kyHbfAb7Jxi2SG+o4VPUTmQMMuHG2V9ctJpYg1TX47dkwQ7f+LLDlLgVb+z2UsEcUQcJW2OfklZuqhskDnO+r+qxJvENQ25xYe7SKKyszXpZmhuM1z677uApDsXTgRuiNDa/kh3smYGoh4DJCN3S1gQZOrZ0vlyNZt6CuNv+VvPw2eU1oAD2gervaGhmOVOzUaQCHEWEnKNyF3cqri5jr8mUesJ8jtxu1SL2Nm00UswXjkWSRyleGJRFrzW3/wCaJ7fzFH/KbnACNxHUhVNK/h61pr2jnzHAn7tK7ON/dMyuZvFI98OiFwdEHoto80dQuBdQgBCEKQBCEIIZlNkc1MZklv8ALf5pFhRc8NSetnc+tWx7sqWj6lAyvd1cT+arl5PelwOd7qegr5Ir6NTBc+YvY36wA5v3Clm6SM0uka0YsldSe/2VPDyXQSiQVY6hWJtZic18j5gB02lZnKxVKzb4WW4dULgY5kYY5wcWgDcB1VhvRV8V/mRh3Pq55VhqR9HVFbskHGx8JeXMI4nOF0B+6mCk5g3RtbQpzgDfsly8GoqYGGHEZEwt5+kHsPdascDpBY6JY4Ct4ckcbNz3NAtTBFJv8ONwSRy9Jlw3N4ouH2Vv8fj3TAXD4SpM87TTWt+SmFVGb9MfN0eHJ4dGL+ypM0OOHgRgA9TS15M6MvJc6/kKtJqIsjZY+6q6LfFL0pOwPJ5aG18BJPsrj8+EE7yQDyLpZU2ZHvoPBLjwAhEKTj6TmZ0laLcz9wnvgeYA/wDlcOCn4OL5xt/0fC1PwbYsFgeAeCKISZLdoYpnmJWulk2kggCj90vSMUu1THa/c0Ru3NI9xassb/FmPHJH9EzTSP8AdYBffp+RXXx/Ti5X9GepApccpBcPRbX0eaOAroKigcpUJ/TJJoQEJxAIQhBDMI8BRPJXC7noubvhBeTslVor5UdyN6CpMGimRwRSuL3xscR3ISNytQcxfdcvKa6Hbwr7lqPsmqu1+0pzJRdhZjRvY5IkArj8ES47XE25osD7KlvHVaONkAwjoK90uReWtmfLhyTM2Aubu7hZzvB2oSG2axkMjJ5aQD+9L0cTg54+6t7wiBWL7bPN43gpjOZs/Lf8eaQrH/SONdGfI2//ACH/ACtsvCXLlCMGml1daV7Gp0YOV4RxW0W5OQ3/AOwqrL4Zw2EXlZEnx5hpak2QZHE3x2CVvBRZZys89n+FoXNDopsho+JCqeD4Zhxcxk8uRPK66a17rA/Jb2VlZABaI6HNmlTbbnNce5tUcvwVI38XEDi1gFM7lT1mZscRa0/QFHFy6gvoTRA9llatlF79l/JS2m3smJmtbt3Hu7lQwXeXqULieC4V8dky+qq+bseCKO02fddOJ0xHJX8aPZgoPRLbMHtDh0ItG/5Wzdx0eYfoWug1SiXLodwkRVSD6GBdS9xRuXUQMQlbkbkEM8/v+Vwv+UncFwuQWY/d8o3/ACkbvhG/4QQNdIRZVuOT/t7+LWbI+mOI6qy2RwxTf1bVnc3Ik0jT4ENOReD7AKdG+ws7HmLm0RVAK1C9cnqNTG6lRa3cJ+LJTi2+CFTDx7JuK8eafslyWh0/DUjftKsCSwPcqiHd01jiVZRpaE45VotByr5bztrnp1CkH31UZWCVu0nj4RR0WZRPJXNyvuw4dpAbz2NrPlaYnkHqiidA93pIvk8Kg+MUW9AOFa3JU1UluFu0LyeaHRZA8sg8ELMyZmvmc6+qVLlOa9zAeOiSXWpSf2EWxjn00lUpZwyq5JPROkfTSVlzuJyA2+vCvHTKZNuj3GA8uw4CeTsCs7vhZuky78CLm6FK3u+Vs4v6nmcqqTQ7cUF1JO75RvUuC9Kjt1otJ3lG4pn0QO3fK5vSS5G74QQzARfZJsIsIJHLhNJV/KC5Q3QEyPMe1l0CbVl5phASIwA0E9eqYXWFh8mfaZt8aPSCQ1p2yfBCfHJTlTEgI6/Ck2SlWMq0OTp2aAkC62anAhVY5mkcqTpgOivVnV3TWzYZMC3ggp0cwpYEeSWOsK6zOaAN31fCsITadxNcSX3QX8jkLL/3BtCr/NQlzacCHB3FV7IoapNmuXj3VHNcAHdyRaqu1JxbQFEikiTIdM7c79FBdMYHWEnIlDWqL5o2NLiRQWRn54LSegHZQVk9UV3Zfm5ThQ6p73Bwr2KycQkzOlJurV9sod1VHt0VUkh8jxtWfkEeZHVWSSp5WSIx7/CzXSOc7cTzakEnJ2eu8P5bZIpYg4HY66+61d4XjvDuQYM63GmS+iz7r1gdwtXjSuNGDy4dcjHbx7o3j3SQ4I3BdJyjt490bx7pO4I3BADt491zd8pW/wCFzzB7IIZgWjclb0b/AJQSN3hTxojk5DGCq6uPwqGXnQYcTpZnhrR+p+AoeD/EsWqZ2VjOY2J4AdELsub3/NJzNqOh2GHaSNp4LHEEVSju+FczYt7d7fqHUfCzt3ysOS3ZsJkyTGd38rjz8FcdKWOsm2HuutcHNLTz8Ku8mJxa4XH2PsoWxj8LbZO45CkJAsx8j8f1M9TO/wALrM3dzYpNg2vCOrZpGQVwlNzAHFrzRHdVXZgr7KvJLucXHumJtsmMa9Nh2UGCy4JZ1FoFg8rGMzugPCVLmeUADypaJjLZsnUn88UUoZ8rWlpfd9/ZYrtQJHAIKrvy5XdXfoqjLZsyZIiYdzjR7LNysz8QQAKAVJ0jn9SV0GlFAnZowyxtYAPzRLkho4olZ+9RdLt5JVPjt2Q4q7Y10xv1GylvnofJ4A9yqE2cAfS0u5ofJVnHa8HzZvrPRvZo/wApiWiU5f8Ahpxl7AxrX0W0Qfletws1uXA19jdXqHyvDmauOOUvU9dyNC01mVjOAlZI0BruQ8XyCncaTjKv04eZiUo3+H0PcEb1h+H/ABLieIcEZEB2yDiWMnljv8fK1A9aMptMx6LO8Wjf8qqJQeRS75gUfIFFkvSzIl77UbKYirMPzDaoazruNo2OZZ3AvI9EYPLihCs0NUUfN9V8QZWpz+fK82OGsHRo9lHTNYn0zNhzsZ5bNGdwvofcfZCFRxTGQ/j4fY/DninD8RYwdEfLyALkhJ5HyPcK1k45Y4vZy3uB2QhZ+XDFeGjjbcdlYvo2Clun5I6115QhcvRHQkV3SCOyx3B6gqpK1wJfCQD3b2KEK6gqGVoS3UmWWvOxw7FS/HRkfUhCnrRHW/SP4yK/qSsidklbShCErBQS2ivvHuoumA4QhSoItJsicho60El2ewH6kIU9UV92Jl1RjBdivlJdkyZbtsfAQhSoorRaxoI8c73Hc/pZ7fZP890j/Kibvcew7IQjogbZegxWx0553Hr8LyfjjNuWLGAHUuNfoP7oQm4ILucvI/qzD0XWsvQs9mTjO5bw5p6Pb7FfV9F8UQa3i+bAacBT4yfUw/3HyhC0XFMy62ajcvcRZItOZMXGwOKQhK6IZKC9GB/C75g90ITaFuKP/9k=",
   "refs": [
    {
     "t": ":gigi:",
     "c": "Emojis",
     "color": "#cdb8ff",
     "d": "Desde el primer día",
     "q": "Gigi",
     "f": "10 nov 2026"
    },
    {
     "t": "Neko warn",
     "c": "Frases",
     "color": "#ffe14d",
     "d": "La justicia del server. También neko kick, kill y banana",
     "q": "Elena",
     "f": "11 nov 2026"
    },
    {
     "t": "El server de Minecraft",
     "c": "El server",
     "color": "#7df0ff",
     "d": "Yupi talando a cambio de una armadura, Elena llevándose todo y Nat amenazando con robar el resto",
     "q": "Denis",
     "f": "14 nov 2026"
    },
    {
     "t": "Glep, esclavo del capitalismo",
     "c": "Gente",
     "color": "#ffffff",
     "d": "El nombre de Xavier",
     "q": "Xavier",
     "f": "7 dic 2026"
    },
    {
     "t": "El hombre zorra",
     "c": "Frases",
     "color": "#ffe14d",
     "d": "Sat se lo puso solo. Según Luin, es el que dice que mide 1.80 y mide 1.74",
     "q": "Sat",
     "f": "30 nov 2026"
    },
    {
     "t": ":vaginaporfavor:",
     "c": "Emojis",
     "color": "#cdb8ff",
     "d": "\"¿Viste cómo se llama el emoji, joawapp?\"",
     "q": "Luin",
     "f": "29 nov 2026"
    },
    {
     "t": "Es una vibe",
     "c": "Frases",
     "color": "#ffe14d",
     "d": "Aprobación máxima",
     "q": "Luin",
     "f": "10 nov 2026"
    },
    {
     "t": "\"Vos y ese damn everyone\"",
     "c": "El server",
     "color": "#7df0ff",
     "d": "Se lo dijo Luin a Elena un minuto después del primer mensaje fijado, por anunciar un tuit",
     "q": "Luin",
     "f": "10 nov 2026"
    },
    {
     "t": ":didicamelsus:",
     "c": "Emojis",
     "color": "#cdb8ff",
     "d": "Zack dice que él inventó el meme",
     "q": "Zack",
     "f": "29 dic 2026"
    },
    {
     "t": "Fork found in kitchen",
     "c": "Frases",
     "color": "#ffe14d",
     "d": "Zack cuando alguien dice algo obvio",
     "q": "Zack",
     "f": "11 nov 2026"
    },
    {
     "t": "Elena no quiere el gallopinto",
     "c": "Gente",
     "color": "#ffffff",
     "d": "\"Yo por no gustar del gallopinto a la horca\"",
     "q": "Elena",
     "f": "10 nov 2026"
    },
    {
     "t": "\"Bañarse es un poco machista\"",
     "c": "Momentos",
     "color": "#8dff7a",
     "d": "Zack el día de Navidad. Fijado",
     "q": "Zack",
     "f": "25 dic 2026"
    }
   ]
  },
  {
   "nombre": "Nivel 3",
   "imagen": "data:image/jpeg;base64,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",
   "refs": [
    {
     "t": ":gatopiensa:",
     "c": "Emojis",
     "color": "#cdb8ff",
     "d": "El emoji más usado del server",
     "q": "Joa",
     "f": "10 nov 2026"
    },
    {
     "t": "Todo termina en -wapp",
     "c": "Gente",
     "color": "#ffffff",
     "d": "Manowapp, ñañawapp, tumorwapp, cabrawap, Wassapop",
     "q": "Luin",
     "f": "10 nov 2026"
    },
    {
     "t": ":sat:",
     "c": "Emojis",
     "color": "#cdb8ff",
     "d": "Sat, versión emoji",
     "q": "Elena",
     "f": "10 nov 2026"
    },
    {
     "t": "Baldeska, no llegarás a Jamaica",
     "c": "Gente",
     "color": "#ffffff",
     "d": "El nombre de Valeska. Hoy es amenaza para cualquiera: \"no vas a llegar a Jamaica\"",
     "q": "Aly",
     "f": "10 nov 2026"
    },
    {
     "t": "GTA 6",
     "c": "Momentos",
     "color": "#8dff7a",
     "d": "Elena no lo compra porque cuesta lo mismo que sus lentes de contacto. Sat: \"pero si estás jugando GTA 6\"",
     "q": "Joa",
     "f": "15 nov 2026"
    },
    {
     "t": "Ink y sus formas demoniacas",
     "c": "Gente",
     "color": "#ffffff",
     "d": "El nombre de Ink",
     "q": "Puchan",
     "f": "11 nov 2026"
    },
    {
     "t": "Peso pluma",
     "c": "Elecciones y peleas",
     "color": "#ffb454",
     "d": "El apodo de Denis",
     "q": "Luin",
     "f": "11 nov 2026"
    },
    {
     "t": "Admin bueno, admin malo y admin banano",
     "c": "El server",
     "color": "#7df0ff",
     "d": "Los rangos oficiales. Puchan es la banana",
     "q": "Joa",
     "f": "10 nov 2026"
    },
    {
     "t": "#wifedat",
     "c": "Frases",
     "color": "#ffe14d",
     "d": "También de Zack",
     "q": "Zack",
     "f": "10 nov 2026"
    },
    {
     "t": "Soy Kaeya",
     "c": "Gente",
     "color": "#ffffff",
     "d": "Yashiro. Siempre es Kaeya",
     "q": "Elena",
     "f": "10 nov 2026"
    },
    {
     "t": "Finquero",
     "c": "Gente",
     "color": "#ffffff",
     "d": "Denis, según Joa: \"¿dónde andará ese hpta finquero?\"",
     "q": "Joa",
     "f": "12 nov 2026"
    },
    {
     "t": "La mera yuca de la sopa",
     "c": "El server",
     "color": "#7df0ff",
     "d": "Lo inventó Gadiel para hablar de sí mismo y terminó siendo nombre de canal",
     "q": "Gadiel",
     "f": "13 nov 2026"
    },
    {
     "t": "La fila del paro",
     "c": "Gente",
     "color": "#ffffff",
     "d": "Lo que dice Denis cuando ve quiénes están conectados",
     "q": "Denis",
     "f": "19 nov 2026"
    },
    {
     "t": "Me presento, soy Miércoles Addams",
     "c": "Gente",
     "color": "#ffffff",
     "d": "El personaje de Gigi. El texto lo improvisó Sat",
     "q": "Sat",
     "f": "11 nov 2026"
    },
    {
     "t": "Solo nicaragüenses",
     "c": "El server",
     "color": "#7df0ff",
     "d": "La regla de entrada que anunció Elena: \"no me vayan a meter a ningún tico\"",
     "q": "Elena",
     "f": "4 dic 2026"
    },
    {
     "t": "La relación porcentaje/precio",
     "c": "Momentos",
     "color": "#8dff7a",
     "d": "Sat defendiendo la toña de litro. Fijado",
     "q": "Sat",
     "f": "26 nov 2026"
    },
    {
     "t": "Elena contra Denis: las elecciones",
     "c": "Elecciones y peleas",
     "color": "#ffb454",
     "d": "2 de diciembre: votación de quién es más guapo de los dos, con campaña, defensores y acusaciones",
     "q": "Denis",
     "f": "2 dic 2026"
    }
   ]
  },
  {
   "nombre": "Nivel 4",
   "imagen": "data:image/jpeg;base64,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",
   "refs": [
    {
     "t": "Top 3 negratas",
     "c": "Frases",
     "color": "#ffe14d",
     "d": "El ranking que nadie pidió. Sat le dio el top 1 a Diego en el juicio",
     "q": "Gadiel",
     "f": "14 nov 2026"
    },
    {
     "t": "Inkwarneado",
     "c": "Gente",
     "color": "#ffffff",
     "d": "Ink viviendo a un warn del ban. El emoji existe por eso",
     "q": "Puchan",
     "f": "12 nov 2026"
    },
    {
     "t": "Chico goofy y Chico Gofio",
     "c": "Gente",
     "color": "#ffffff",
     "d": "El nombre de Doxir y su versión: \"ya llegó Chico Gofio a calmar las aguas\"",
     "q": "Mary",
     "f": "18 nov 2026"
    },
    {
     "t": "Elena al día con Miraculous",
     "c": "Gente",
     "color": "#ffffff",
     "d": "Todo se detiene porque Elena está viendo Ladybug",
     "q": "Elena",
     "f": "10 nov 2026"
    },
    {
     "t": "Perro loco mae",
     "c": "Frases",
     "color": "#ffe14d",
     "d": "Con todas sus permutaciones",
     "q": "Aly",
     "f": "11 nov 2026"
    },
    {
     "t": "El uwulock",
     "c": "Momentos",
     "color": "#8dff7a",
     "d": "Zack puso a medio server a hablar en uwu. Lo mejor fue el 21 de diciembre: \"BOT DE MIEWDA\"",
     "q": "Zack",
     "f": "17 dic 2026"
    },
    {
     "t": "Chomboleska",
     "c": "Gente",
     "color": "#ffffff",
     "d": "Valeska y el Chombo. Lo inventó Aly",
     "q": "Aly",
     "f": "16 dic 2026"
    },
    {
     "t": "\"Todas iguales, todas similares\"",
     "c": "Frases",
     "color": "#ffe14d",
     "d": "Joa cuando la ignoran",
     "q": "Joa",
     "f": "10 nov 2026"
    },
    {
     "t": "La Overwatch League",
     "c": "Gente",
     "color": "#ffffff",
     "d": "El plan de vida de Joa. Va a comprarles una casa en Nueva Guinea",
     "q": "Joa",
     "f": "13 nov 2026"
    },
    {
     "t": "Trash vs garbage",
     "c": "Gente",
     "color": "#ffffff",
     "d": "Yashiro ante cualquier pelea",
     "q": "Yashiro",
     "f": "11 nov 2026"
    },
    {
     "t": "\"Más famoso que Kanye West\"",
     "c": "Nicaragua Twt",
     "color": "#ff9ade",
     "d": "Luin después del ban, cuando todo el mundo le escribía por el chisme",
     "q": "Luin",
     "f": "10 nov 2026"
    },
    {
     "t": "El concepto de hacer rol norteño en VC",
     "c": "El server",
     "color": "#7df0ff",
     "d": "",
     "q": "Luin",
     "f": "10 nov 2026"
    },
    {
     "t": "Íbamos a robar la luna",
     "c": "Gente",
     "color": "#ffffff",
     "d": "Lia y Elena sobre una foto del grupo",
     "q": "Elena",
     "f": "26 dic 2026"
    }
   ]
  },
  {
   "nombre": "Nivel 5",
   "imagen": "data:image/jpeg;base64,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",
   "refs": [
    {
     "t": "Palacagüina",
     "c": "Gente",
     "color": "#ffffff",
     "d": "La tierra de Denis, y el lugar a donde deportan a quien no lea",
     "q": "Aly",
     "f": "11 nov 2026"
    },
    {
     "t": "Chico Palacaguina",
     "c": "",
     "color": "#b8ffd9",
     "d": "Denis vs elena",
     "q": "",
     "f": "30 dic 2026"
    },
    {
     "t": "Furia incel y furia pincel",
     "c": "Frases",
     "color": "#ffe14d",
     "d": "La de Joa y la versión de Doxir",
     "q": "Joa",
     "f": "10 nov 2026"
    },
    {
     "t": "Jeffsito W",
     "c": "Gente",
     "color": "#ffffff",
     "d": "El alter ego de Luin. Ya es emoji y \"padre del sv\"",
     "q": "Zack",
     "f": "17 nov 2026"
    },
    {
     "t": ":diamasmrda:",
     "c": "Emojis",
     "color": "#cdb8ff",
     "d": "Para los días que no",
     "q": "Luin",
     "f": "30 nov 2026"
    },
    {
     "t": ":rubendarioiguess:",
     "c": "Emojis",
     "color": "#cdb8ff",
     "d": "Doxir lo estrenó en público",
     "q": "Doxir",
     "f": "26 nov 2026"
    },
    {
     "t": ":Nosientonadadesde2019:",
     "c": "Emojis",
     "color": "#cdb8ff",
     "d": "Luin preguntando qué les parecía el nombre",
     "q": "Luin",
     "f": "12 dic 2026"
    },
    {
     "t": "Fan de Teto",
     "c": "Frases",
     "color": "#ffe14d",
     "d": "El insulto para Ink",
     "q": "Zack",
     "f": "13 nov 2026"
    },
    {
     "t": "Los tequeños",
     "c": "Gente",
     "color": "#ffffff",
     "d": "Diego se vende por ellos, Denis los usa de amenaza electoral",
     "q": "Diego",
     "f": "1 dic 2026"
    },
    {
     "t": "Overwatch fue GOTY",
     "c": "Gente",
     "color": "#ffffff",
     "d": "Joa defendiéndolo desde el primer día. No la dejan en paz",
     "q": "Joa",
     "f": "10 nov 2026"
    },
    {
     "t": "Mini negratita / Mini negrata",
     "c": "Gente",
     "color": "#ffffff",
     "d": "El nombre que se puso Yupi",
     "q": "Yupi",
     "f": "23 nov 2026"
    },
    {
     "t": "Dragonbolseta",
     "c": "Frases",
     "color": "#ffe14d",
     "d": "\"Soy Goku de dragonbolseta\"",
     "q": "Denis (eurekas)",
     "f": "18 nov 2026"
    },
    {
     "t": "La palabra chayote",
     "c": "Nicaragua Twt",
     "color": "#ff9ade",
     "d": "En el otro server decían que estaba baneada, así que aquí se escribe por gusto",
     "q": "Joa",
     "f": "10 nov 2026"
    },
    {
     "t": "Mi cultura no es tu disfraz",
     "c": "Frases",
     "color": "#ffe14d",
     "d": "Sat a Elena",
     "q": "Sat",
     "f": "11 nov 2026"
    },
    {
     "t": "Gigideidad",
     "c": "Gente",
     "color": "#ffffff",
     "d": "Gigi llegando al chat",
     "q": "Joa",
     "f": "10 nov 2026"
    },
    {
     "t": "Modo mega maldito diablo",
     "c": "El server",
     "color": "#7df0ff",
     "d": "Lo que se activa antes de deportar a alguien a San Andrés",
     "q": "Gadiel",
     "f": "4 dic 2026"
    },
    {
     "t": "No me aguantas un hielazo",
     "c": "Gente",
     "color": "#ffffff",
     "d": "",
     "q": "Joa",
     "f": "24 nov 2026"
    },
    {
     "t": "Gadiel dormido en VC",
     "c": "",
     "color": "#b8ffd9",
     "d": "",
     "q": "",
     "f": "30 dic 2026"
    },
    {
     "t": "\"Honduras isn't a thing\"",
     "c": "Gente",
     "color": "#ffffff",
     "d": "Luin y Yashiro contra Elena. La otra versión: \"Honduras, municipio rebelde de Nicaragua\"",
     "q": "Luin",
     "f": "14 dic 2026"
    },
    {
     "t": "Nunca se hizo El chupistream",
     "c": "Momentos",
     "color": "#8dff7a",
     "d": "Elena: un shot por cada tontera que diga",
     "q": "Elena",
     "f": "1 dic 2026"
    },
    {
     "t": "El voto en blanco de Sat",
     "c": "Elecciones y peleas",
     "color": "#ffb454",
     "d": "\"No quiero votar, voy a votar en blanco\"",
     "q": "Sat",
     "f": "2 dic 2026"
    }
   ]
  },
  {
   "nombre": "Nivel 6",
   "imagen": "data:image/jpeg;base64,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",
   "refs": [
    {
     "t": "Ponerle -cidio a todos los nombres",
     "c": "Gente",
     "color": "#ffffff",
     "d": "Marycidio, elenacidio, roncidio, liacidio, lujancidio",
     "q": "Mary",
     "f": "13 nov 2026"
    },
    {
     "t": "King Von de Chinandega",
     "c": "Gente",
     "color": "#ffffff",
     "d": "Joa sobre sí misma",
     "q": "Joa",
     "f": "4 dic 2026"
    },
    {
     "t": "Yupi perdida en Plaza Inter",
     "c": "Momentos",
     "color": "#8dff7a",
     "d": "Ocho de la noche, a oscuras y sin bus",
     "q": "Yupi",
     "f": "12 nov 2026"
    },
    {
     "t": "La camina en la mano",
     "c": "Frases",
     "color": "#ffe14d",
     "d": "De Luin. De aquí sale el emoji :laandoenlamanowapp:",
     "q": "Luin",
     "f": "12 nov 2026"
    },
    {
     "t": "Joayahu",
     "c": "Gente",
     "color": "#ffffff",
     "d": "Joa versión Netanyahu",
     "q": "Diego",
     "f": "14 dic 2026"
    },
    {
     "t": "Niños negros",
     "c": "El server",
     "color": "#7df0ff",
     "d": "",
     "q": "Joa",
     "f": "28 dic 2026"
    },
    {
     "t": "Hollywood Pizza contra Papa Jam",
     "c": "Elecciones y peleas",
     "color": "#ffb454",
     "d": "Rolinpin: \"no hay como la papajam\". Zack votó por la Atomic",
     "q": "Xavier",
     "f": "19 dic 2026"
    },
    {
     "t": "Las escaleras eléctricas de Managua",
     "c": "Elecciones y peleas",
     "color": "#ffb454",
     "d": "Alguien dijo que era lo que más le gustaba de Managua. Puchan: \"en Boaco no hay escaleras eléctricas\"",
     "q": "Denis",
     "f": "13 nov 2026"
    },
    {
     "t": "Condega no es real",
     "c": "Gente",
     "color": "#ffffff",
     "d": "\"Segunda moraleja\", de Doxir. Va contra Luin",
     "q": "Doxir",
     "f": "15 dic 2026"
    },
    {
     "t": "Larpear Managua",
     "c": "Momentos",
     "color": "#8dff7a",
     "d": "Denis: \"YO MOGGEO EN MANAGUA\". Joa: \"¿que larpeás? el malecón\"",
     "q": "Ink",
     "f": "24 dic 2026"
    },
    {
     "t": "Turkuditos",
     "c": "El server",
     "color": "#7df0ff",
     "d": "El nombre anterior del canal de mods",
     "q": "Elena",
     "f": "12 dic 2026"
    },
    {
     "t": "el ghast de Gadiel",
     "c": "",
     "color": "#b8ffd9",
     "d": "",
     "q": "",
     "f": "30 dic 2026"
    }
   ]
  },
  {
   "nombre": "Nivel 7",
   "imagen": "data:image/jpeg;base64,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",
   "refs": [
    {
     "t": "Naruto culón",
     "c": "Gente",
     "color": "#ffffff",
     "d": "El sticker de Luin que alguien borró. \"Van a pagar\"",
     "q": "Luin",
     "f": "16 nov 2026"
    },
    {
     "t": "Cerrá las tapas",
     "c": "Frases",
     "color": "#ffe14d",
     "d": "De Mary. Llegó a su punto máximo en el juicio",
     "q": "Mary",
     "f": "12 nov 2026"
    },
    {
     "t": "\"Es un server de discord\"",
     "c": "El server",
     "color": "#7df0ff",
     "d": "Lo que alguien siempre termina diciendo en medio del drama",
     "q": "Elena",
     "f": "11 nov 2026"
    },
    {
     "t": "Pistacho contra napolitano",
     "c": "Elecciones y peleas",
     "color": "#ffb454",
     "d": "La guerra de sabores de Eskimo en VC, 22 de diciembre. \"Mierdacho\", de Yashiro",
     "q": "Nat",
     "f": "26 nov 2026"
    },
    {
     "t": "\"Caballero hace lo suyo y se retira\"",
     "c": "Nicaragua Twt",
     "color": "#ff9ade",
     "d": "Puchan, sobre el discurso",
     "q": "Puchan",
     "f": "16 nov 2026"
    },
    {
     "t": "\"El concepto de que te canalicen en Villa Libertad\"",
     "c": "El server",
     "color": "#7df0ff",
     "d": "Yashiro sobre el audio de la primera llamada",
     "q": "Yashiro",
     "f": "10 nov 2026"
    },
    {
     "t": "Aerosol anti chinandeganos",
     "c": "Gente",
     "color": "#ffffff",
     "d": "Wiwi protegiendo su casa. Joa pidió un edit",
     "q": "Wiwi",
     "f": "14 dic 2026"
    },
    {
     "t": "Le afectan los comentarios EXTERNOS",
     "c": "Elecciones y peleas",
     "color": "#ffb454",
     "d": "El ataque de campaña de Denis contra Elena. Puchan se lo devolvió en tres minutos",
     "q": "Denis",
     "f": "2 dic 2026"
    },
    {
     "t": "El estudio de mercado",
     "c": "El server",
     "color": "#7df0ff",
     "d": "Requisito de Luin para dejar entrar gente nueva",
     "q": "Luin",
     "f": "10 nov 2026"
    },
    {
     "t": "Ladyhondureña vs. pesoplumapalacaguinoxx",
     "c": "Elecciones y peleas",
     "color": "#ffb454",
     "d": "El afiche de Luin para la votación",
     "q": "Luin",
     "f": "2 dic 2026"
    },
    {
     "t": "\"Contexto de mi bananeo\"",
     "c": "Nicaragua Twt",
     "color": "#ff9ade",
     "d": "Luin explicando su propio ban en el chat de VC",
     "q": "Luin",
     "f": "10 nov 2026"
    },
    {
     "t": "Coso 1 y Coso 2",
     "c": "Gente",
     "color": "#ffffff",
     "d": "",
     "q": "Elena",
     "f": "14 dic 2026"
    },
    {
     "t": "Raid MCR",
     "c": "",
     "color": "#b8ffd9",
     "d": "",
     "q": "",
     "f": "30 dic 2026"
    }
   ]
  },
  {
   "nombre": "Nivel 8",
   "imagen": "data:image/jpeg;base64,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",
   "refs": [
    {
     "t": "Columna de Wiwi",
     "c": "",
     "color": "#b8ffd9",
     "d": "",
     "q": "Wiwi",
     "f": "30 dic 2026"
    },
    {
     "t": "El canal de Wordle",
     "c": "Momentos",
     "color": "#8dff7a",
     "d": "La campaña de Lia hasta que se lo hicieron",
     "q": "Lia",
     "f": "16 nov 2026"
    },
    {
     "t": "\"¿Debería ir?\"",
     "c": "El server",
     "color": "#7df0ff",
     "d": "",
     "q": "Lia",
     "f": "10 nov 2026"
    },
    {
     "t": "\"Fue un calentón\"",
     "c": "Nicaragua Twt",
     "color": "#ff9ade",
     "d": "La explicación oficial del ban de Luin, admitida en la llamada",
     "q": "Elena",
     "f": "16 nov 2026"
    },
    {
     "t": "Joa solo sale a comprar 10 pesos de gallopinto",
     "c": "Gente",
     "color": "#ffffff",
     "d": "",
     "q": "Luin",
     "f": "5 dic 2026"
    },
    {
     "t": "7 servers de discord siendo admin",
     "c": "Nicaragua Twt",
     "color": "#ff9ade",
     "d": "Otra credencial presentada en el juicio",
     "q": "Pinolillo",
     "f": "16 nov 2026"
    },
    {
     "t": "\"Dice Luinn que es su server\"",
     "c": "El server",
     "color": "#7df0ff",
     "d": "El mensaje que Diego tenía que llevarle al otro server",
     "q": "Luin",
     "f": "11 nov 2026"
    },
    {
     "t": "El espía",
     "c": "Nicaragua Twt",
     "color": "#ff9ade",
     "d": "\"Al espía que esté viendo esto que la chupe\", de Doxir, tres veces seguidas",
     "q": "Doxir",
     "f": "16 nov 2026"
    },
    {
     "t": "\"Te voy a internar en La Mascota\"",
     "c": "Momentos",
     "color": "#8dff7a",
     "d": "Joa. También ofrece ir a dejarte a Los Pipitos",
     "q": "Joa",
     "f": "15 nov 2026"
    },
    {
     "t": "La parálisis del sueño con VC de fondo",
     "c": "Momentos",
     "color": "#8dff7a",
     "d": "Puchan no podía moverse y solo oía a los de la llamada. A Ink le pasó con Denis explicando el fanservice",
     "q": "Puchan",
     "f": "15 nov 2026"
    },
    {
     "t": "\"He baneado cuentas de discord solo por esa palabra\"",
     "c": "Nicaragua Twt",
     "color": "#ff9ade",
     "d": "",
     "q": "Zack",
     "f": "16 nov 2026"
    },
    {
     "t": "Pasante de admin",
     "c": "El server",
     "color": "#7df0ff",
     "d": "El cargo con el que entró Sat al equipo",
     "q": "Diego",
     "f": "11 nov 2026"
    },
    {
     "t": "Escapa de Denis",
     "c": "Gente",
     "color": "#ffffff",
     "d": "El juego de Roblox que Joa quiere hacer, con la foto de Denis y sus chistes predeterminados",
     "q": "Joa",
     "f": "12 nov 2026"
    },
    {
     "t": "Saoko papi saoko",
     "c": "Frases",
     "color": "#ffe14d",
     "d": "La defensa de Sat cuando lo acusan. Fijado",
     "q": "Sat",
     "f": "22 nov 2026"
    }
   ]
  },
  {
   "nombre": "Nivel 9",
   "imagen": "data:image/jpeg;base64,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",
   "refs": [
    {
     "t": "Chinkungunya",
     "c": "Frases",
     "color": "#ffe14d",
     "d": "La enfermedad oficial, escrita de cinco maneras. A Sat le arruinó una ida a beber MMD",
     "q": "Yupi",
     "f": "11 nov 2026"
    },
    {
     "t": "The cat in the hat",
     "c": "Momentos",
     "color": "#8dff7a",
     "d": "El que no pueda leer dos páginas se va baneado, o deportado a Palacagüina, Condega o Wakanda",
     "q": "Joa",
     "f": "28 nov 2026"
    },
    {
     "t": "\"Prohibido divertirse\"",
     "c": "El server",
     "color": "#7df0ff",
     "d": "Zack el primer día. Quedó para cualquier regla",
     "q": "Zack",
     "f": "10 nov 2026"
    },
    {
     "t": "Jairito",
     "c": "Gente",
     "color": "#ffffff",
     "d": "Aly. Luin, Sat, Joa y Yupi lo usan cuando dice algo muy suyo",
     "q": "Luin",
     "f": "12 nov 2026"
    },
    {
     "t": "\"Llevo 10 años en discord\"",
     "c": "Nicaragua Twt",
     "color": "#ff9ade",
     "d": "Frase de la llamada que se volvió currículum. Respuesta: \"10 AÑOS BUSCA TRABAJO\"",
     "q": "Gadiel",
     "f": "16 nov 2026"
    },
    {
     "t": "esa damn moto",
     "c": "Nicaragua Twt",
     "color": "#ff9ade",
     "d": "El que defendió a MMD desde el otro server, en la llamada. \"Él y esa damn moto\", de Luin",
     "q": "Luin",
     "f": "14 nov 2026"
    },
    {
     "t": "SI ME HICIERA EL DE LA LENGUA",
     "c": "",
     "color": "#b8ffd9",
     "d": "",
     "q": "",
     "f": "30 dic 2026"
    },
    {
     "t": "la secretaria",
     "c": "Nicaragua Twt",
     "color": "#ff9ade",
     "d": "Transcribía la llamada como si fuera un juicio de verdad.",
     "q": "Elena",
     "f": "16 nov 2026"
    },
    {
     "t": "#freeluninn",
     "c": "Nicaragua Twt",
     "color": "#ff9ade",
     "d": "Campaña por Luin durante la llamada. También hubo #freemegamalditodiablo",
     "q": "Puchan",
     "f": "16 nov 2026"
    },
    {
     "t": "Jodete ####",
     "c": "Nicaragua Twt",
     "color": "#ff9ade",
     "d": "",
     "q": "Luin",
     "f": "10 nov 2026"
    },
    {
     "t": "Aly y su Taypan 110",
     "c": "Gente",
     "color": "#ffffff",
     "d": "",
     "q": "Yupi",
     "f": "16 dic 2026"
    },
    {
     "t": "Ex AMIGA de Gadiel",
     "c": "",
     "color": "#b8ffd9",
     "d": "",
     "q": "",
     "f": "30 dic 2026"
    },
    {
     "t": "Ex de Glep",
     "c": "",
     "color": "#b8ffd9",
     "d": "",
     "q": "",
     "f": "30 dic 2026"
    },
    {
     "t": "La Maruchan de las 4 de la mañana",
     "c": "Momentos",
     "color": "#8dff7a",
     "d": "Lia: \"a Diego lo volveré a invitar a otra Maruchan de un Super Express a las 4 de la mañana\"",
     "q": "Lia",
     "f": "21 dic 2026"
    },
    {
     "t": "El funeral de Denis",
     "c": "Gente",
     "color": "#ffffff",
     "d": "16 de noviembre: Denis se salió del server, lo dieron por muerto y organizaron el velorio en Palacagüina",
     "q": "Lia",
     "f": "16 nov 2026"
    },
    {
     "t": "La salida del 19",
     "c": "Momentos",
     "color": "#8dff7a",
     "d": "Cannon event",
     "q": "Sat",
     "f": "28 nov 2026"
    }
   ]
  },
  {
   "nombre": "Nivel 10",
   "imagen": "data:image/jpeg;base64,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",
   "refs": [
    {
     "t": "Fuliculiador",
     "c": "Gente",
     "color": "#ffffff",
     "d": "El nombre de Gadiel. Derivado: \"fuliculidiseñador\"",
     "q": "Sat",
     "f": "11 nov 2026"
    },
    {
     "t": "Los managuitas",
     "c": "Nicaragua Twt",
     "color": "#ff9ade",
     "d": "El grupo que nadie quiere volver a ser. De ahí salen \"Mega maldito managuitas\" y #TeamManaguitas2",
     "q": "",
     "f": "11 nov 2026"
    },
    {
     "t": "Eurekas",
     "c": "Gente",
     "color": "#ffffff",
     "d": "La otra cuenta de Denis, que vino a negociar su regreso",
     "q": "Denis (eurekas)",
     "f": "15 nov 2026"
    },
    {
     "t": ":rinolengua:",
     "c": "Emojis",
     "color": "#cdb8ff",
     "d": "Es un hipopótamo",
     "q": "Zack",
     "f": "10 nov 2026"
    },
    {
     "t": "La pata de la mesa",
     "c": "Gente",
     "color": "#ffffff",
     "d": "",
     "q": "Joa",
     "f": "10 nov 2026"
    },
    {
     "t": "Goku de dragonbolseta saca a Ladybug",
     "c": "",
     "color": "#b8ffd9",
     "d": "",
     "q": "",
     "f": "30 dic 2026"
    },
    {
     "t": "Diego y Concentrix",
     "c": "Gente",
     "color": "#ffffff",
     "d": "\"Es que yo soy Concentrix, mae\"",
     "q": "Diego",
     "f": "11 nov 2026"
    },
    {
     "t": "Freddie Mercury",
     "c": "Nicaragua Twt",
     "color": "#ff9ade",
     "d": "El chiste de Luin de que él y Freddie Mercury iban a estar juntos en el inframundo. La otra mitad del caso en su contra. Se la achacó a un TikTok que le salió",
     "q": "Luin",
     "f": "10 nov 2026"
    },
    {
     "t": "Ruin, pedime perdón",
     "c": "Nicaragua Twt",
     "color": "#ff9ade",
     "d": "La diferencia entre los dos adminchats, según Elena",
     "q": "Elena",
     "f": "11 nov 2026"
    },
    {
     "t": "Glitchcore en VC",
     "c": "El server",
     "color": "#7df0ff",
     "d": "Sat sobre la conexión de Aly",
     "q": "Sat",
     "f": "10 nov 2026"
    },
    {
     "t": "El WAP de Joawap",
     "c": "Gente",
     "color": "#ffffff",
     "d": "Doxir: \"es por White Anglosaxon and Protestant\"",
     "q": "Doxir",
     "f": "15 dic 2026"
    },
    {
     "t": "El discurso de Diego",
     "c": "Nicaragua Twt",
     "color": "#ff9ade",
     "d": "",
     "q": "Yupi",
     "f": "16 nov 2026"
    },
    {
     "t": "Vecina de Doxir",
     "c": "",
     "color": "#b8ffd9",
     "d": "",
     "q": "",
     "f": "30 dic 2026"
    }
   ]
  }
 ]
};
