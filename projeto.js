function iniciar() {
    let nome = prompt('Bem vindo(a) à Garagem! Qual é o seu nome?');
    alert(`Olá,${nome}!`);

    let pergunta1 = prompt('Você prefere velocidade ou conforto?');
    alert(`Você escolheu ${pergunta1}.`);

    let pergunta2 = prompt('Você anda mais na cidade ou na estrada?');
    alert(`Você escolheu ${pergunta2} `);

    let carro1 = 'Mustang';
    let carro2 = 'Civic Si';
    let carro3 = "Corolla";
    let carro4 = 'Onix';

    if (pergunta1 === 'velocidade' && pergunta2 === 'estrada'){
        alert(`${nome}, o carro ideal para você é o ${carro1}.`);
    }
    else if (pergunta1 === 'velocidade' && pergunta2 === 'cidade'){
        alert(`${nome}, o carro ideal para você é o ${carro2}.`);
    }
    else if(pergunta1 === 'conforto' && pergunta2 === 'estrada'){
        alert(`${nome}, o carro ideal para você é o ${carro3}`);
    }
    else{
        alert(`${nome}, o carro ideal para você é o ${carro4}`);
    }

    alert(`Obrigado por visitar a Garagem, ${nome}! volte sempre.`);
}
