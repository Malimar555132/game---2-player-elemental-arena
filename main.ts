namespace SpriteKind {
    export const player1 = SpriteKind.create()
    export const player2 = SpriteKind.create()
    export const projectile1kind = SpriteKind.create()
    export const projectile2kind = SpriteKind.create()
    export const ult1kind = SpriteKind.create()
    export const ult2kind = SpriteKind.create()
}
sprites.onDestroyed(SpriteKind.projectile2kind, function (sprite) {
    Attack_Count_p2 += -1
})
sprites.onOverlap(SpriteKind.player1, SpriteKind.ult2kind, function (sprite, otherSprite) {
    otherSprite.startEffect(effects.fountain, 500)
    sprites.destroy(otherSprite)
    info.player1.changeLifeBy(-3)
})
controller.player2.onButtonEvent(ControllerButton.A, ControllerButtonEvent.Pressed, function () {
    if (player_2_on_screen == 1) {
        if (Attack_Count_p2 <= 2) {
            Attack_Count_p2 += 1
            projectile2 = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . 8 8 . . . . . . . 
                . . . . . . 8 9 9 8 . . . . . . 
                . . . . . . 6 9 9 6 . . . . . . 
                . . . . . . . 6 6 . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mp.getPlayerSprite(mp.playerSelector(mp.PlayerNumber.Two)), -100, 0)
            projectile2.setKind(SpriteKind.projectile2kind)
            projectile2.setFlag(SpriteFlag.AutoDestroy, true)
        }
    }
})
sprites.onDestroyed(SpriteKind.ult2kind, function (sprite) {
    ult_2_count = 0
    ult_2_tracker = 0
})
// ult_1_count = “Do I currently have an ult sprite?”
// only =1 when ult sprite is on the screen if it is charging OR if it is flying through the air
// 
// ult_1_tracker = “Has this ult been fired yet, or is it still charging?”
// it is = 0 
// when there has been no ult ever created at start of program, or when ult is being charged, or after ult is destroyed
// it is =1 ONLY when ult is flying through the air after being fired
controller.B.onEvent(ControllerButtonEvent.Repeated, function () {
    if (player_1_on_screen == 1) {
        if (ult_1_count < 1) {
            ult_1_count += 1
            ult_1 = sprites.create(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . 4 4 4 4 . . . . . . 
                . . . . 4 4 4 5 5 4 4 4 . . . . 
                . . . 3 3 3 3 4 4 4 4 4 4 . . . 
                . . 4 3 3 3 3 2 2 2 1 1 4 4 . . 
                . . 3 3 3 3 3 2 2 2 1 1 5 4 . . 
                . 4 3 3 3 3 2 2 2 2 2 5 5 4 4 . 
                . 4 3 3 3 2 2 2 4 4 4 4 5 4 4 . 
                . 4 4 3 3 2 2 4 4 4 4 4 4 4 4 . 
                . 4 2 3 3 2 2 4 4 4 4 4 4 4 4 . 
                . . 4 2 3 3 2 4 4 4 4 4 2 4 . . 
                . . 4 2 2 3 2 2 4 4 4 2 4 4 . . 
                . . . 4 2 2 2 2 2 2 2 2 4 . . . 
                . . . . 4 4 2 2 2 2 4 4 . . . . 
                . . . . . . 4 4 4 4 . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, SpriteKind.ult1kind)
            ult_1.setFlag(SpriteFlag.AutoDestroy, true)
        }
        // REFACTORING IDEAS (2 of them)
        // 
        // REFACTOR IDEA 1
        // later can probably just make ult 1 tracker use the ult 1 sprite and put it in the if () because it is either true or false (i using 1 or 0)
        // might also need a if to cover the two cases 
        // case 1 ult is on screen and charging
        // case 2 ult is on screen and in flight
        // 
        // REFACTOR IDEA 2
        // also can probably put if statements in all the overlaps of attacks and if depending on what attack it is have different affect
        if (ult_1_tracker < 1) {
            ult_1.setPosition(mp.getPlayerSprite(mp.playerSelector(mp.PlayerNumber.One)).x + 5, mp.getPlayerSprite(mp.playerSelector(mp.PlayerNumber.One)).y)
            scaling.scaleByPercent(ult_1, 3, ScaleDirection.Uniformly, ScaleAnchor.Middle)
        }
    }
})
sprites.onDestroyed(SpriteKind.projectile1kind, function (sprite) {
    Attack_Count_p1 += -1
})
controller.player2.onButtonEvent(ControllerButton.B, ControllerButtonEvent.Repeated, function () {
    if (player_2_on_screen == 1) {
        if (ult_2_count < 1) {
            ult_2_count += 1
            ult_2 = sprites.create(assets.image`player 2 ult`, SpriteKind.ult2kind)
            ult_2.setFlag(SpriteFlag.AutoDestroy, true)
        }
        if (ult_2_tracker < 1) {
            ult_2.setPosition(mp.getPlayerSprite(mp.playerSelector(mp.PlayerNumber.Two)).x - 5, mp.getPlayerSprite(mp.playerSelector(mp.PlayerNumber.Two)).y)
            scaling.scaleByPercent(ult_2, 3, ScaleDirection.Uniformly, ScaleAnchor.Middle)
        }
    }
})
sprites.onOverlap(SpriteKind.player2, SpriteKind.ult1kind, function (sprite, otherSprite) {
    otherSprite.startEffect(effects.fire, 500)
    sprites.destroy(otherSprite)
    info.player2.changeLifeBy(-3)
})
sprites.onOverlap(SpriteKind.player1, SpriteKind.projectile2kind, function (sprite, otherSprite) {
    otherSprite.startEffect(effects.fountain, 500)
    sprites.destroy(otherSprite)
    info.player1.changeLifeBy(-1)
})
controller.player2.onButtonEvent(ControllerButton.B, ControllerButtonEvent.Released, function () {
    if (ult_2_tracker < 1 && ult_2_count == 1) {
        ult_2_tracker = 1
        ult_2.vx += -100
    }
})
sprites.onDestroyed(SpriteKind.ult1kind, function (sprite) {
    ult_1_count = 0
    ult_1_tracker = 0
})
controller.player1.onButtonEvent(ControllerButton.A, ControllerButtonEvent.Pressed, function () {
    if (player_1_on_screen == 1) {
        if (Attack_Count_p1 <= 2) {
            Attack_Count_p1 += 1
            projectile1 = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . 4 4 . . . . . . . 
                . . . . . . 4 5 5 4 . . . . . . 
                . . . . . . 2 5 5 2 . . . . . . 
                . . . . . . . 2 2 . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mp.getPlayerSprite(mp.playerSelector(mp.PlayerNumber.One)), 100, 0)
            projectile1.setKind(SpriteKind.projectile1kind)
            projectile1.setFlag(SpriteFlag.AutoDestroy, true)
        }
    }
})
controller.B.onEvent(ControllerButtonEvent.Released, function () {
    // this makes sure that there exists a ultimate attack on screen to shoot forward and also 
    // 
    // it also makes sure that ult 1 tracker is less then 1 because that checks if it has been fired yet and makes sure that it has not been fired yet (ult 1 tracker = 0 means it has not been fired yet) (ult tracker = 1 means it has been fired AND has not been destroyed so it is  mid flight)
    if (ult_1_tracker < 1 && ult_1_count == 1) {
        ult_1_tracker = 1
        ult_1.vx += 100
    }
})
info.player1.onLifeZero(function () {
    mp.gameOverPlayerWin(mp.playerSelector(mp.PlayerNumber.Two))
})
sprites.onOverlap(SpriteKind.player2, SpriteKind.projectile1kind, function (sprite, otherSprite) {
    otherSprite.startEffect(effects.fire, 500)
    sprites.destroy(otherSprite)
    info.player2.changeLifeBy(-1)
})
info.player2.onLifeZero(function () {
    mp.gameOverPlayerWin(mp.playerSelector(mp.PlayerNumber.One))
})
// MAKE NOT ATTACK WHEN NOT ON SCREEN
// 
// add countdown have it say winner who has more health if reach 0
// 
// 
// 
// add scrolling background?
// 
// maybe add secondary attack type
// hold down to charge does 3 dmg
// 
// make a attack smaller
// make b attack special only can do once every???
let projectile1: Sprite = null
let ult_2: Sprite = null
let Attack_Count_p1 = 0
let ult_1_tracker = 0
let ult_1: Sprite = null
let ult_1_count = 0
let ult_2_tracker = 0
let ult_2_count = 0
let projectile2: Sprite = null
let Attack_Count_p2 = 0
let player_2_on_screen = 0
let player_1_on_screen = 0
scene.setBackgroundImage(img`
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffe444444444ff4444fffffff444444444ff44444fffff44445ff444444444ff44444ffff5444ff44444444444fff44444ffffff5444fffffffffffffffffffffffffffff
    ffffffffffffffffffffffffff444444444ff444efffffff444444444ffe4444fffff4444fffe44444444fff4444fffff44ff544444444444ffff4444fffffff444fffffffffffffffffffffffffffff
    ffffffffffffffffffffffffff444fffff4ff444efffffffe444ffff4ffe4444ffff44444ffff444ffff5fff44444ffff44ff4efff444fff4fff54444fffffff444fffffffffffffffffffffffffffff
    ffffffffffffffffffffffffff444ffffffff444efffffffe444fffffffe44444fff44444ffff444ffffffff44444efff44ff4ffff444fffffff444445ffffff444fffffffffffffffffffffffffffff
    ffffffffffffffffffffffffff444ffffffff444efffffffe444fffffffe44444fff44444ffff444ffffffff44e444fff44fffffff444fffffff44f444ffffff444fffffffffffffffffffffffffffff
    ffffffffffffffffffffffffff444ffffffff444efffffffe444fffefffe44544ff44e444ffff444fff4ffff44f4444ff44fffffff444ffffff545f444ffffff444fffffffffffffffffffffffffffff
    ffffffffffffffffffffffffff4444444ffff444efffffffe444444efffe44f444f44f444ffff4444444ffff44ff444ef44fffffff444ffffff44ffe444fffff444fffffffffffffffffffffffffffff
    ffffffffffffffffffffffffff4444444ffff444efffffffe444444efffe44f444f44f444ffff4444444ffff44ff4444f44fffffff444ffffff44fff444fffff444fffffffffffffffffffffffffffff
    ffffffffffffffffffffffffff444ffffffffe44efffffffe444fffefffe44fe4444ff444ffff444fff4ffff44fff444444fffffff444fffff444444444fffff444fffffffffffffffffffffffffffff
    ffffffffffffffffffffffffff444ffffffffe44efffffffe444fffffffe44ff4444ff444ffff444ffffffff44ffff44444fffffff444fffff444444444fffff444fffffffffffffffffffffffffffff
    ffffffffffffffffffffffffff444ffffffffe44efffffffe444fffffffe44ff4444ff444ffff444ffffffff44ffffe4444fffffff444fffff44eeeff444ffff444fffffffffffffffffffffffffffff
    ffffffffffffffffffffffffff444fffff4ffe44effff4ffe444ffffeffe44ffe44fff444ffff444fffff4ff44fffff4444fffffff444ffff444fffff444ffff444ffff4ffffffffffffffffffffffff
    ffffffffffffffffffffffffff444444444ffe44444444ffe44444444ffe44fff44fff444ffff44444444eff44ffffff444fffffff444ffff44efffff444efff44444444ffffffffffffffffffffffff
    ffffffffffffffffffffffffff444444444ff444444444ff444444444ff444fff4ffff4444ff444444444fff444fffffe44ffffff4444fff444ffffff4444ff444444444ffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffff44444ffffff44444444ffffff444444444ff5444effff4444fffff4444fffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffff4444ffffff4444444444fffff44444444fff4444fffff44ffffff5444effffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffff4444fffffff444fff444fffff444ffff4fff44444ffff44ffffff44444ffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffff44444fffffff444ffff444ffff444ffffffff44444ffff44ffffff44444ffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffefffffffffffffffff44f444ffffff444ffff444ffff444ffffffff444444fff44fffff444444ffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffeeffffffffffffffff44f444ffffff444fff4444ffff444fff4ffff44f4444ff44fffff44ff444fffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffefffffffffffffff44ef444ffffff444ff4444fffff4444444ffff44fe444ff44fffff44ff444fffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffeeffffffffffffff44fff444fffff44444444ffffff4444444ffff44ff4444f44fffff44ff444fffffffffffffff8fffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffeefffffffffffff44fff444fffff4444444fffffff444fff4ffff44fff444444ffff44efff444fffffffffffff88fffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffeffffffffffff444444444fffff444f4444ffffff444ffffffff44fffe44444ffff444444444fffffffffffff88fffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffff4444444444ffff44fff444ffffff444ffffffff44ffff44444ffff444444444ffffffffffff88ffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffff44fffff444ffff44fffe444fffff444fffff4ff44fffff4444fff444ffff4444fffffffffff88ffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffff444fffff444ffff44ffff444effff444444444ff44fffff4444fff44efffff444ffffffffff8ffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffefffffff444fffff4444ffe444ffff444fffe444444444ff444fffff444fff44ffffff444ffffffffff8ffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffeeffff4444ffff44444ff4444ffff4444ff444444444ef4544ffffff44ff4444ffff44444ffffffff8fffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffeefffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff88fffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffeefffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff88ffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff88fffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffeeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff888fffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffefffffffefffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff88fffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffff22ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff888ffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffeeffffffffffffefffffffffffffffffffffffffffffffffffffffffffffffffffffff88fffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffe2fffffffffffffefffffffffffffffffffffffffffffffffffffffffffffffffffff68ffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffe2fffffffffffffeffffffffffffffffffffffffffffffffffffffffff88ffffffff668ffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffee2fffffffffffffeefffffffffffffffffffffffffffffffffffffffff8fffffffff68fffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffeeffffffffffffffefffffffffffffffffffffffffffffffffffffffff8ffffffffff6ffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffe2ffffffffffffeeefffffffffffffffffffffffffffffffffffffffff8fffffffffc68fffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffefffffffffffffeeeeffffffffffffffffffffffffffffffffffffffff8fffffffffc68fffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffeefffffffffffffeeeeffffffffffffffffffffffffffffffffffffffff8ffffffffff8ffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffeefffffffeffffffeeeefeffffffffffffffffffffffffffffffffffff88ffffffffff88fffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffeeffffffffeffffffeeeeeffffffffffffffffffffffffffffffff8ff88fffffffffff88fffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffeefffffffffefffffeeeeeefffffffffffffffffffffffffffff88ff88fffffffffffff8fffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffeeffffffffffffffffffeeeeeeeefffffffffffffffffffffff8ff88fffffffffffffff8fffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffeeffffeffffffeefffffeee222eeffffffffffffffffffff888f888fffffffffffffff8fffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffeefffffefffffeeeffffeee2222efeeffffffffffffffff8888888ffffffffffffffff8fffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffeefffffeefffffeeeeffffeeeee2eeefffffffffffffff88888888ff8fffffffffffff8fffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffeffffffffffeeeffffffffffffee2ffffffffffffff66888888f888ffffffffffff88fffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffeeffffffffffeffffffffffffffe22fffffffffffff96666688888ffffffffffffff88fffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffeefffffffffeffeffffffffffff4effffffffffff69c66688888fffffffffffffff8ffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffefffffffffefffffffffffffffefffffffffffff666666f88ffffffffffffffff88ffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff666668f8fffffffffffffffff88ffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffffffffffffffff666668ffff8fffffffffffff88ffffffffffffffffffffff8ffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffeeffffffffffffffffff6666fffffffffffffffffff888fffffffffffffffffffff8fffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffeeeeffffeeeffffffffffffffe4efffefffffffffffff666ffffff8ff8fffffffff888ffffffffffffffffffffff8fffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffeeeeeeeeeeeeeeeffffffffffff44ffe4fffffffffffff6fff6888fff8fffffffffffffffffffffffffffffffffff8fffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffefffffffefffffffffffffffffffffff2fffffffffffffff6888688ffffffffff88888ffffffffffffffffffffffff8fffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffeffffffffffffffffffffffffffffffff4ffffffffffffff6688688ff8fffffffffffffffffffffffffffffffffffff8fffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffeefffffffffffffffffffffffffffffffff4ffffffffffffff6688888f8f8ffffffffffffffff88888fffffffffffffff8fffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff2ffffffffffffff68f8888ff8ffffffffffffff888888fffffffffffffffff88ffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffee24ffffffffffffffffff88f8888fffffffffff8f88888888ffffffffffffffff88ffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffe2fffffffffffffffffff888888fffffffffff88866688888ffffffffffffffff88ffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffffeeffffff2fffffffffffffffffffff8888ffffffffff88886668f8888ffffffffffffffff8ffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffee22efff2fffffffeffffffffffff8888ff88ff8fffff8888666688888ffffffffffffffff8ffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffeefffe2ff2224ffffffffefffffffffffff888ff88ff8fff888888866688888ffffffffffffffff8ffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffefffefffeffffffffffffffffffffffffffffffff8f8f8888f888888888888ffffffffffffffff8ffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffeeeffffffffffffffff8ffffffffff88f8ff888888888888888888fffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffefefffffeffffffffffffffffffffffffff888ff8888888688888f88888ffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffeffffffffffffffffffffffffeefffffffffffffffffffffff8888888f86888668888fffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffeeeeefffffffffffffffffffffffffee4ffffffffffffffffffffff6888666f68866688888fffff88888fffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffeffefffffffffffffffffffffffffefffe4ffffffffffffffffffffff6888866866666688888ffffff88888ffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffefffffffffffffffffffeefffffefffff4fffffffffffffffffffff868888888666666888f8fffffff88888fffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffeffffffffffffffffffffeffffefeefe24ffffffffffffffffffffff888866886666688888fffffffff8888fffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffeefffffee4feefffffffffffffffffffffff888866688866888888ffffffffff8888f88fffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffe22fffffef2ffeefffffeeffffffffffffffff888f6668f6888888ffffffffffffffff888fffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffeee2fffefee4effe2ffffffefffeffffffffffff88ff66888f888888ffffffffffffffff88ffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffefffffffffffffeffffeee224fffe2fffffeeefffffffffffffff888f88888f88888fffffffffffffffff88ffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffefffffffffffffffee2ffefee2feffe4eefffffffffffff888fff8888ffffffffffffffffffffff88fffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffeefeeffffffffeeffeeefffeffe4fffe442eeffffffffffff888fff888fff8888888fffffffffffff88fffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffefffffffffffe2fffffeeeefe4e4444efefffffffff888fffffff888888888ffffffffffffff88fffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffefffffffffeee2ffffffee444444442eeffffffffff688fffffff888f8888f8fffffffffffff88fffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffefffffffffeeefffffffee4444545442eeefffff888888ffffffff88fff88888ffffffffffff88fffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffeefefffffffeeefffffffeee444ee4ffe44efff88888888fffffffff88fffffff8fffffffffff888fffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffefffffffeeeffffffffeee445fffffff4ff88888888ffffffffffff88ffffff8ffffffffff888ffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffeeeffffffee2ffffffeeee244fffeffff888888888888ffffffffffff88f8fffffffffffff888fffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffeffffffff2effffffffee2444fffffffff88888f8888ffffffffffffff8f8ffffffff8888888ffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffefffeffffffeeffffffffffffee2fffffffffffffffffffffffffffffffff8f8fffffff888888ffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffeefffffffeeffffffffffffefeffffffffffffffffffffffffffffffffff8fffffff8888888ffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffeffffffffffeefffffeffeeeffeeefffffffffffffffffffffffffffffffff8fffffff8ff888fffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffeeffffffffffffeeeeffffffcefffffffffffffffffffffffffffffffff8ff88ffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffeeffffffffffffffee2fe4feffffffffffffffffffffffffffffffffff8fff88ffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffeefffffffffffffeeeee44eeffffffffffffffffffffffffff8fffffffffff88ffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffefffffffffffefffefffffffffffffeeffeeeefffeffff8ffffffffffffffffff8ffffffffff88fffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffeeffeefffffffffffeffffeeffffffffffffffffffffffffffffffffffffffff8ffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffeeeeefffffffffffffffefffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffeeeeeefffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffeeeeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffeeefffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    `)
pause(3000)
info.startCountdown(60)
scene.setBackgroundImage(img`
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    66666666666666666aaaa666666666666666666666666666666666666aaaa666666666666666666666666666666666666aaaa666666666666666666666666666666666666aaaa6666666666666666666
    66666666666aaaaaaaaaaa66666666666666666666666666666aaaaaaaaaaa66666666666666666666666666666aaaaaaaaaaa66666666666666666666666666666aaaaaaaaaaa666666666666666666
    66666666aaaaaaaaaaaaaa66666666666666666666666666aaaaaaaaaaaaaa66666666666666666666666666aaaaaaaaaaaaaa66666666666666666666666666aaaaaaaaaaaaaa666666666666666666
    666666aaaaaaaaaaaaaaaa666666666666666666666666aaaaaaaaaaaaaaaa666666666666666666666666aaaaaaaaaaaaaaaa666666666666666666666666aaaaaaaaaaaaaaaa666666666666666666
    66666aaaaaaaaaaaaaaaaa66666666666666666666666aaaaaaaaaaaaaaaaa66666666666666666666666aaaaaaaaaaaaaaaaa66666666666666666666666aaaaaaaaaaaaaaaaa666666666666666666
    66666aaaaaaaaaaaaaaaaa66666666666666666666666aaaaaaaaaaaaaaaaa66666666666666666666666aaaaaaaaaaaaaaaaa66666666666666666666666aaaaaaaaaaaaaaaaa666666666666666666
    6666aaaaaaaaaaaaaaaaaaa666666666666666666666aaaaaaaaaaaaaaaaaaa666666666666666666666aaaaaaaaaaaaaaaaaaa666666666666666666666aaaaaaaaaaaaaaaaaaa66666666666666666
    6666aaaaaaaaaaaaaaaaaaa666666666666666666666aaaaaaaaaaaaaaaaaaa666666666666666666666aaaaaaaaaaaaaaaaaaa666666666666666666666aaaaaaaaaaaaaaaaaaa66666666666666666
    666aaaaaaaaaaaaaaaaaaaa666666aaa66666666666aaaaaaaaaaaaaaaaaaaa666666aaa66666666666aaaaaaaaaaaaaaaaaaaa666666aaa66666666666aaaaaaaaaaaaaaaaaaaa666666aaa66666666
    666aaaaaaaaaaaaaaaaaaaa66666aaaaa6666666666aaaaaaaaaaaaaaaaaaaa66666aaaaa6666666666aaaaaaaaaaaaaaaaaaaa66666aaaaa6666666666aaaaaaaaaaaaaaaaaaaa66666aaaaa6666666
    66aaaaaaaaaaaaaaaaaaaaa66666aaaaa666666666aaaaaaaaaaaaaaaaaaaaa66666aaaaa666666666aaaaaaaaaaaaaaaaaaaaa66666aaaaa666666666aaaaaaaaaaaaaaaaaaaaa66666aaaaa6666666
    66aaaaaaaaaaaaaaaaaaaaa66666aaaaa666666666aaaaaaaaaaaaaaaaaaaaa66666aaaaa666666666aaaaaaaaaaaaaaaaaaaaa66666aaaaa666666666aaaaaaaaaaaaaaaaaaaaa66666aaaaa6666666
    66aaaaaaaaaaaaaaaaaaaaa66666aaaaaa66666666aaaaaaaaaaaaaaaaaaaaa66666aaaaaa66666666aaaaaaaaaaaaaaaaaaaaa66666aaaaaa66666666aaaaaaaaaaaaaaaaaaaaa66666aaaaaa666666
    6aaaaaaaaaaaaaaaaaaaaaa66666aaaaaa6666666aaaaaaaaaaaaaaaaaaaaaa66666aaaaaa6666666aaaaaaaaaaaaaaaaaaaaaa66666aaaaaa6666666aaaaaaaaaaaaaaaaaaaaaa66666aaaaaa666666
    6aaaaaaaaaaaaaaaaaaaaaa66666aaaaaa6666666aaaaaaaaaaaaaaaaaaaaaa66666aaaaaa6666666aaaaaaaaaaaaaaaaaaaaaa66666aaaaaa6666666aaaaaaaaaaaaaaaaaaaaaa66666aaaaaa666666
    6aaaaaaaaaaaaaaaaaaaaaa6666aaaaaaa6666666aaaaaaaaaaaaaaaaaaaaaa6666aaaaaaa6666666aaaaaaaaaaaaaaaaaaaaaa6666aaaaaaa6666666aaaaaaaaaaaaaaaaaaaaaa6666aaaaaaa666666
    aaaaaaaaaaaaaaafaaaaaaa6666aaaaaaa6666aaaaaaaaaaaaaaaaafaaaaaaa6666aaaaaaa6666aaaaaaaaaaaaaaaaafaaaaaaa6666aaaaaaa6666aaaaaaaaaaaaaaaaafaaaaaaa6666aaaaaaa6666aa
    aaaaaaaaaaaaaaffaaaaaaa6666aaaaaaa66aaaaaaaaaaaaaaaaaaffaaaaaaa6666aaaaaaa66aaaaaaaaaaaaaaaaaaffaaaaaaa6666aaaaaaa66aaaaaaaaaaaaaaaaaaffaaaaaaa6666aaaaaaa66aaaa
    aaaaaaaaaaaaaaffaaaaaaa6666aaaaaaaa6aaaaaaaaaaaaaaaaaaffaaaaaaa6666aaaaaaaa6aaaaaaaaaaaaaaaaaaffaaaaaaa6666aaaaaaaa6aaaaaaaaaaaaaaaaaaffaaaaaaa6666aaaaaaaa6aaaa
    aaaaaaaaaaaaaffffaaaaaa6666aaaaaaaaaaaaaaaaaaaaaaaaaaffffaaaaaa6666aaaaaaaaaaaaaaaaaaaaaaaaaaffffaaaaaa6666aaaaaaaaaaaaaaaaaaaaaaaaaaffffaaaaaa6666aaaaaaaaaaaaa
    aaaaaaaaaaafffffaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaafffffaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaafffffaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaafffffaaaaaaaaaaaaaaaaaaaaaaaa
    aaaaaaaaaaaaafffaaaaaaaaaaaaaaacccccccaaaaaaaaaaaaaaafffaaaaaaaaaaaaaaacccccccaaaaaaaaaaaaaaafffaaaaaaaaaaaaaaacccccccaaaaaaaaaaaaaaafffaaaaaaaaaaaaaaacccccccaa
    aaaaaaaaaaaafffffaaaaaaaaaaaacccccccccccaaaaaaaaaaaafffffaaaaaaaaaaaacccccccccccaaaaaaaaaaaafffffaaaaaaaaaaaacccccccccccaaaaaaaaaaaafffffaaaaaaaaaaaaccccccccccc
    caaaaaaaaaaafffffffaaaaaaaaacccccccccccccaaaaaaaaaaafffffffaaaaaaaaacccccccccccccaaaaaaaaaaafffffffaaaaaaaaacccccccccccccaaaaaaaaaaafffffffaaaaaaaaacccccccccccc
    cccaaaaaaaaffffffaaaaaaaaacccccccccccccccccaaaaaaaaffffffaaaaaaaaacccccccccccccccccaaaaaaaaffffffaaaaaaaaacccccccccccccccccaaaaaaaaffffffaaaaaaaaacccccccccccccc
    ccccaaaaafffffffffaaaaaaacccccccccccccccccccaaaaafffffffffaaaaaaacccccccccccccccccccaaaaafffffffffaaaaaaacccccccccccccccccccaaaaafffffffffaaaaaaaccccccccccccccc
    cccccaaaaaaffffffffaaaaacccccccccccccccccccccaaaaaaffffffffaaaaacccccccccccccccccccccaaaaaaffffffffaaaaacccccccccccccccccccccaaaaaaffffffffaaaaacccccccccccccccc
    ccccccaaccfffffffaaaaaacccccccccccccccccccccccaaccfffffffaaaaaacccccccccccccccccccccccaaccfffffffaaaaaacccccccccccccccccccccccaaccfffffffaaaaaaccccccccccccccccc
    ccccccccccccffffffaaaaccfcccccccccccccccccccccccccccffffffaaaaccfcccccccccccccccccccccccccccffffffaaaaccfcccccccccccccccccccccccccccffffffaaaaccfccccccccccccccc
    ccccccccccfffffffffaacccfcccccccccccccccccccccccccfffffffffaacccfcccccccccccccccccccccccccfffffffffaacccfcccccccccccccccccccccccccfffffffffaacccfccccccccccccccc
    cccccccccfffffffffffcccffccccccccccccccccccccccccfffffffffffcccffccccccccccccccccccccccccfffffffffffcccffccccccccccccccccccccccccfffffffffffcccffccccccccccccccc
    cccccccfffffffffffccccccffcccccccccccccccccccccfffffffffffccccccffcccccccccccccccccccccfffffffffffccccccffcccccccccccccccccccccfffffffffffccccccffcccccccccccccc
    cccccccccfffffffffcccccffccccccccccccccccccccccccfffffffffcccccffccccccccccccccccccccccccfffffffffcccccffccccccccccccccccccccccccfffffffffcccccffccccccccccccccc
    cccccccccfffffffccccccffffcccccccccccccccccccccccfffffffccccccffffcccccccccccccccccccccccfffffffccccccffffcccccccccccccccccccccccfffffffccccccffffcccccccccccccc
    ccccccccffcffffffffccffffffcccccccccccccccccccccffcffffffffccffffffcccccccccccccccccccccffcffffffffccffffffcccccccccccccccccccccffcffffffffccffffffccccccccccccc
    ccccccccccffffffffffcccffcccccccccccfcccccccccccccffffffffffcccffcccccccccccfcccccccccccccffffffffffcccffcccccccccccfcccccccccccccffffffffffcccffcccccccccccfccc
    ccccccccfffffffffffccffffffcccccccccfcccccccccccfffffffffffccffffffcccccccccfcccccccccccfffffffffffccffffffcccccccccfcccccccccccfffffffffffccffffffcccccccccfccc
    cccfcccffffffffffffcffffffffcccccccfffcccccfcccffffffffffffcffffffffcccccccfffcccccfcccffffffffffffcffffffffcccccccfffcccccfcccffffffffffffcffffffffcccccccfffcc
    cccffcccccffffffffffffffffccccccccccffcccccffcccccffffffffffffffffccccccccccffcccccffcccccffffffffffffffffccccccccccffcccccffcccccffffffffffffffffccccccccccffcc
    ccffccccffffffffffffffffffffcccccccffcccccffccccffffffffffffffffffffcccccccffcccccffccccffffffffffffffffffffcccccccffcccccffccccffffffffffffffffffffcccccccffccc
    cccffccffffffffffffffffffffffcccccffffcccccffccffffffffffffffffffffffcccccffffcccccffccffffffffffffffffffffffcccccffffcccccffccffffffffffffffffffffffcccccffffcc
    ccfffffffffffffffffffffffffccccccccffffcccfffffffffffffffffffffffffccccccccffffcccfffffffffffffffffffffffffccccccccffffcccfffffffffffffffffffffffffccccccccffffc
    cccffffffffffffffffffffffffffcccccffffcccccffffffffffffffffffffffffffcccccffffcccccffffffffffffffffffffffffffcccccffffcccccffffffffffffffffffffffffffcccccffffcc
    cccfffffffffffffffffffffffffffcccffffffccccfffffffffffffffffffffffffffcccffffffccccfffffffffffffffffffffffffffcccffffffccccfffffffffffffffffffffffffffcccffffffc
    ccffffffffffffffffffffffffffccccccffffccccffffffffffffffffffffffffffccccccffffccccffffffffffffffffffffffffffccccccffffccccffffffffffffffffffffffffffccccccffffcc
    cfffffffffffffffffffffffffffffccfffffffccfffffffffffffffffffffffffffffccfffffffccfffffffffffffffffffffffffffffccfffffffccfffffffffffffffffffffffffffffccfffffffc
    ccfffffffffffffffffffffffffffffccfffffffccfffffffffffffffffffffffffffffccfffffffccfffffffffffffffffffffffffffffccfffffffccfffffffffffffffffffffffffffffccfffffff
    ccffffffffffffffffffffffffffffccffffffffccffffffffffffffffffffffffffffccffffffffccffffffffffffffffffffffffffffccffffffffccffffffffffffffffffffffffffffccffffffff
    fffffffffffffffffffffffffffffffcfffffffffffffffffffffffffffffffffffffffcfffffffffffffffffffffffffffffffffffffffcfffffffffffffffffffffffffffffffffffffffcffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    `)
scroller.scrollBackgroundWithSpeed(-35, 0, scroller.BackgroundLayer.Layer0)
mp.setPlayerSprite(mp.playerSelector(mp.PlayerNumber.One), sprites.create(assets.image`fire`, SpriteKind.player1))
mp.setPlayerSprite(mp.playerSelector(mp.PlayerNumber.Two), sprites.create(assets.image`water model 2`, SpriteKind.player2))
player_1_on_screen = 1
player_2_on_screen = 1
mp.getPlayerSprite(mp.playerSelector(mp.PlayerNumber.One)).setPosition(0, 50)
mp.getPlayerSprite(mp.playerSelector(mp.PlayerNumber.Two)).setPosition(160, 50)
mp.moveWithButtons(mp.playerSelector(mp.PlayerNumber.One), 0, 100)
mp.moveWithButtons(mp.playerSelector(mp.PlayerNumber.Two), 0, 100)
mp.getPlayerSprite(mp.playerSelector(mp.PlayerNumber.One)).setStayInScreen(true)
mp.getPlayerSprite(mp.playerSelector(mp.PlayerNumber.Two)).setStayInScreen(true)
info.player1.setLife(5)
info.player2.setLife(5)
