# what LinkedSignal solve

In Angular , sometimes we have some state depends on another state

# Example

Imagine that u have an e-commerce platform and you have a list of shipping ("Air" , "sea"..)
and you have an option to select an item from this list

what happen if the list changes ? , here the problem occurs , the selected items can be invalid

so using a normal signal doesn't automatically handle this

# Definition of linked signal

is a mutable signal that linked to other signals it behaves like a (signal , computed);
