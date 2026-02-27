require('dotenv').config();
const { codigos } = require('../buttons/abrirVerificacao');

module.exports = {
    id: 'verificacao_modal', // 🔑 id deve ser igual ao customId do modal
    async execute(interaction) {

        const codigoDigitado = interaction.fields.getTextInputValue('codigo_input');
        const codigoSalvo = codigos.get(interaction.user.id);

        if (!codigoSalvo) {
            return interaction.reply({
                content: 'Código expirado. Clique no botão novamente.',
                ephemeral: true
            });
        }

        if (codigoDigitado !== codigoSalvo) {
            return interaction.reply({
                content: '❌ Código incorreto!',
                ephemeral: true
            });
        }

        const cargoVerificado = process.env.CARGO_VERIFICADO_ID;

        if (!cargoVerificado) {
            return interaction.reply({
                content: 'Erro: Cargo de verificação não configurado no .env',
                ephemeral: true
            });
        }

        await interaction.member.roles.add(cargoVerificado);
        codigos.delete(interaction.user.id);

        await interaction.reply({
            content: '✅ Você foi verificado com sucesso!',
            ephemeral: true
        });
    }
};