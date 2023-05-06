from rembg import remove
from PIL import Image

# input = Image.open(input_path)
# output = remove(input)
# output.save(output_path)

import cv2

input_path = './public/img/collection/0.png'
output_path = 'output.png'

input = cv2.imread(input_path)
output = cv2.rembg(input)
# output = remove(input)
cv2.imwrite(output_path, output)