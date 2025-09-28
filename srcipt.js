class MainScene extends Phaser.Scene {
    constructor(){ super('main'); }
    preload(){
        this.load.image('player', 'https://i.imgur.com/6u6pF4p.png'); // űrhajó
        this.load.image('ufo', 'https://i.imgur.com/5fQf9fB.png'); // UFO
        this.load.image('bullet', 'https://i.imgur.com/8oTt1Ql.png'); // lövedék
    }
    create(){
        this.level = 1;
        this.score = 0;

        this.player = this.physics.add.sprite(400, 550, 'player').setCollideWorldBounds(true);
        this.cursors = this.input.keyboard.createCursorKeys();
        this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

        this.bullets = this.physics.add.group();
        this.ufos = this.physics.add.group();

        this.createUFOs();

        this.physics.add.overlap(this.bullets, this.ufos, this.hitUFO, null, this);

        document.getElementById('restartBtn').addEventListener('click', ()=>{ this.scene.restart(); });
        this.scoreText = document.getElementById('score');
        this.updateScore();
    }

    createUFOs(){
        this.ufos.clear(true,true);
        let rows = this.level + 2;
        let cols = 6;
        for(let row=0; row<rows; row++){
            for(let col=0; col<cols; col++){
                let ufo = this.ufos.create(100+col*100, 80+row*60, 'ufo');
                ufo.setVelocityX(50 + this.level*10);
            }
        }
    }

    hitUFO(bullet,ufo){
        bullet.destroy();
        ufo.destroy();
        this.score += 10;
        this.updateScore();

        if(this.ufos.countActive() === 0){
            this.level++;
            if(this.level > 5){
                this.showWin();
            } else {
                this.createUFOs();
            }
        }
    }

    updateScore(){
        this.scoreText.innerText = `Pont: ${this.score}`;
    }

    update(){
        // Player movement
        if(this.cursors.left.isDown) this.player.setVelocityX(-200);
        else if(this.cursors.right.isDown) this.player.setVelocityX(200);
        else this.player.setVelocityX(0);

        // Shoot bullets
        if(Phaser.Input.Keyboard.JustDown(this.spaceKey)){
            let bullet = this.bullets.create(this.player.x, this.player.y-20, 'bullet');
            bullet.setVelocityY(-300);
        }

        // UFO movement and bounce
        this.ufos.getChildren().forEach(ufo=>{
            if(ufo.x >= 750) ufo.setVelocityX(-Math.abs(ufo.body.velocity.x));
            else if(ufo.x <= 50) ufo.setVelocityX(Math.abs(ufo.body.velocity.x));
        });
    }

    showWin(){
        this.add.rectangle(400,300,800,600,0x000000,0.7).setDepth(100);
        this.add.text(400,280,'Gratulálok! Nyertél!',{fontSize:'36px',color:'#fff'}).setOrigin(0.5).setDepth(101);
        this.add.text(400,330,'A galaxis most biztonságban van!',{fontSize:'18px',color:'#ddd'}).setOrigin(0.5).setDepth(101);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    physics: { default:'arcade', arcade:{ gravity:{y:0}, debug:false } },
    scene: [MainScene],
    parent: 'gameContainer'
};

const game = new Phaser.Game(config);
