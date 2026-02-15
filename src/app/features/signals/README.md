# signal Feature (Angular 21+)

# what's a signal ?

a **signal** is a reactive state that holds a data of different types it allows angular automatically to **react to changes** in the ui whenever the value changes

# why signals

Before , Angular relied on **change detection** which checked all components to find changes
but now with signals **automatically know which variables changed** make application :

- fast and more efficient
- more flexible
- less prone to memory leaks

# which types of signals we have ?

Angular provides the following types of signals :

- `signals` basic reactive state
- `computed` derived signals
- `linkedSignal` writable and linked to other signals

# whats signal () ?

a signal its a reactive state **observed by angular**
when its value changes angular update the ui automatically

# computed

the `computed()` derives their value from other signals ,
and if the dependent signals changes , the computed signal **automatically recalculate**

A computed signal is **readonly** so you cannot change its value

# linked signal

A linked signal it's a signal that can be **linked to other signals**
it can behave like a

# effect

it is a reactive call back function that watch on signals and execute a code when their value changes

# when we need to use a signal ?

we need to use signal if we have for example a state change in the ui and it should be sync so we need to use it
