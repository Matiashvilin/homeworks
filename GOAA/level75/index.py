
car = {
    "company": "Toyota",
    "model": "Corolla",
    "mileage": 150000,
    "year": 2015,
    "condition": "კარგი",  
}


def check_condition(condition):
    if condition == "კარგი" or condition == "ცუდი":
        print("car is in {} condition".format(condition))
    else:
        print("condition is unknown")

check_condition(car["condition"])
