execute if entity @s[tag=has_cloud_layer_boost] run return 0

attribute @s minecraft:flying_speed modifier add the_place:cloud_layer_boost 0.5 add_multiplied_base
tag @s add has_cloud_layer_boost