export class UI {
  constructor(objectManager) {
    this.om = objectManager;

    const colors = [0x4CC3D9, 0xff5555, 0x55ff88, 0xffcc00];
    let colorIdx = 0;

    document.getElementById('btn-color').addEventListener('click', () => {
      colorIdx = (colorIdx + 1) % colors.length;
      this.om.setColor(colors[colorIdx]);
    });

    const btnRot = document.getElementById('btn-rotate');
    btnRot.addEventListener('click', () => {
      const on = this.om.toggleRotation();
      btnRot.textContent = `Вращение: ${on ? 'вкл' : 'выкл'}`;
    });

    document.getElementById('sel-model').addEventListener('change', (e) => {
      this.om.setModel(e.target.value);
    });
  }
}
