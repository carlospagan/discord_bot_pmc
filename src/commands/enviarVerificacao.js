const { 
    SlashCommandBuilder, 
    EmbedBuilder, 
    ActionRowBuilder, 
    ButtonBuilder, 
    ButtonStyle 
} = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('enviarverificacao')
        .setDescription('Envia o painel de verificação'),

    async execute(interaction) {

        const embed = new EmbedBuilder()
            .setTitle('🔐 Verificação')
            .setDescription(`
Antes de se registrar na policia, é necessário passar por uma verificação para garantir que você leu e concorda com todos os termos:

• Ao entrar para a PMC, você deve realizar um período mínimo de serviço de 30 dias ativos (trabalhados), qualquer tipo de ausência ou inatividade pode acarretar em na sua exoneração da corporação, juntamente com uma multa, no valor de R$ 70.000,00.
• Todos os oficiais estão sujeitos as normas impostas pelo Coronel, qualquer tipo de insubordinação ou desrespeito pode acarretar em punições, como advertências, suspensão ou até mesmo exonerado da corporação. Caso você seja exonerado num período inferior a 30 dias de serviço, também será multado em R$ 70.000,00.
• A compra de qualquer item VIP não garante sua permanência na corporação, caso você seja expulso por qualquer motivo, não haverá reembolso do valor gasto.
• Recrutas não possuem acesso aos carros ou fardamentos de categoria VIP (adquiridos com diamantes), caso seja pego utilizando um desses itens, será exonerado imediatamente, sem direito a reembolso.
• Recrutas não estão autorizados a patrulharem sozinhos, ou somente com outros recrutas (sem autorização de um superior), de tal forma, não poderão sair à paisana (fora de serviço) durante a formação enquanto recrutas. Qualquer quebra de norma nesse sentido, acarretará na sua exoneração imediata.

Clique no botão abaixo para aceitar os termos.
            `)
            .setColor('Green');

        const button = new ButtonBuilder()
            .setCustomId('abrir_verificacao')
            .setLabel('Aceitar Termos')
            .setStyle(ButtonStyle.Primary);

        const row = new ActionRowBuilder().addComponents(button);

        await interaction.reply({
            embeds: [embed],
            components: [row]
        });
    }
};